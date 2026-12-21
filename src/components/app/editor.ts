import { browserMessages } from "../../i18n/browser";
// Draft editor: settings with autosave, uploads one file per request with progress and retry,
// poster frames for videos, reorder and remove, preview, and opening the poll.
import {
  announce, api, ApiError, confirmDialog, copyField, fileSize, h, languageLink, NEW_POLL_FORM, sheetStrip, sticker, thumb, upload, type Item, type Poll,
} from "./client";

const t = browserMessages("editor");

type Kind = "image" | "video";

const KINDS = {
  image: { mimes: ["image/jpeg", "image/png", "image/webp", "image/gif"], max: 10_000_000 },
  video: { mimes: ["video/mp4", "video/webm"], max: 30_000_000 },
} as const;
const MAX_ITEMS = 16;

interface Row {
  key: string;
  name: string;
  status: "queued" | "uploading" | "ready" | "error";
  item?: Item;
  file?: File;
  poster?: Promise<Blob | null>;
  preview?: string;
  progress: number;
  error?: string;
  canRetry?: boolean;
  busy?: boolean;
  abort?: () => void;
}

const ICONS = {
  up: "m5 12.5 5-5 5 5",
  down: "m5 7.5 5 5 5-5",
  remove: "M5.5 5.5l9 9m0-9-9 9",
  retry: "M15.5 9.5a5.5 5.5 0 1 1-1.8-4.1M15.5 3.5v3.6h-3.6",
};

function icon(name: keyof typeof ICONS) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 20 20");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "1.8");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", ICONS[name]);
  svg.appendChild(path);
  return svg;
}

/** Grabs one frame about a quarter in (at most 1 s) as a JPEG, or null if the browser can't decode it. */
export function capturePoster(file: File): Promise<Blob | null> {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(file);
    const video = document.createElement("video");
    let settled = false;
    const done = (blob: Blob | null) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      URL.revokeObjectURL(url);
      video.removeAttribute("src");
      video.load();
      resolve(blob);
    };
    const timer = window.setTimeout(() => done(null), 8000);
    video.muted = true;
    video.playsInline = true;
    video.preload = "auto";
    video.onloadedmetadata = () => {
      const duration = Number.isFinite(video.duration) ? video.duration : 4;
      video.currentTime = Math.min(1, duration / 4);
    };
    video.onseeked = () => {
      const scale = Math.min(1, 1280 / Math.max(video.videoWidth, video.videoHeight, 1));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(video.videoWidth * scale);
      canvas.height = Math.round(video.videoHeight * scale);
      if (!canvas.width || !canvas.height) return done(null);
      canvas.getContext("2d")!.drawImage(video, 0, 0, canvas.width, canvas.height);
      canvas.toBlob((blob) => done(blob), "image/jpeg", 0.85);
    };
    video.onerror = () => done(null);
    video.src = url;
  });
}

export function mountEditor(root: HTMLElement) {
  let poll: Poll | null = JSON.parse(root.querySelector("[data-initial]")!.textContent!);
  const $ = <T extends HTMLElement>(selector: string) => root.querySelector<T>(selector)!;
  const question = $<HTMLInputElement>("#question");
  const questionError = $("#question-error");
  const cap = $<HTMLInputElement>("#voter-cap");
  const capError = $("#voter-cap-error");
  const playsOnce = $<HTMLInputElement>("#plays-once");
  const kindInputs = [...root.querySelectorAll<HTMLInputElement>("input[name=kind]")];
  const topInputs = [...root.querySelectorAll<HTMLInputElement>("input[name=top]")];
  const saveState = $("[data-save-state]");
  const list = $<HTMLOListElement>("[data-items]");
  const dropzone = $("[data-dropzone]");
  const fileInput = $<HTMLInputElement>("[data-file-input]");
  const pick = $<HTMLButtonElement>("[data-pick]");
  const openButton = $<HTMLButtonElement>("[data-open]");
  const preview = $<HTMLAnchorElement>("[data-preview]");
  const openHint = $("[data-open-hint]");
  const editorError = $("[data-editor-error]");

  let kind: Kind = poll?.kind ?? (kindInputs.find((input) => input.checked)?.value as Kind) ?? "image";
  const rows: Row[] = (poll?.items ?? []).map((item) => ({
    key: item.id, name: item.label || t("editorUntitled"), status: "ready", item, progress: 1,
  }));
  let focusAfter: { key: string; action: string } | null = null;

  // Settings ------------------------------------------------------------------

  const setSave = (text: string, error = false) => {
    saveState.textContent = text;
    saveState.dataset.tone = error ? "error" : "";
  };
  const showError = (message: string | null) => {
    editorError.textContent = message ?? "";
    editorError.hidden = !message;
  };

  const questionValue = () => question.value.replace(/\s+/g, " ").trim();
  const capValue = () => {
    const value = Number(cap.value);
    return Number.isInteger(value) && value >= 1 && value <= 200 ? value : null;
  };
  const topValue = () => Number(topInputs.find((input) => input.checked)?.value ?? 3) as 1 | 3 | 5;

  function fieldError(input: HTMLInputElement, target: HTMLElement, message: string) {
    target.textContent = message;
    if (message) input.setAttribute("aria-invalid", "true");
    else input.removeAttribute("aria-invalid");
  }

  const settings = () => ({ question: questionValue(), topSize: topValue(), playsOnce: kind === "video" && playsOnce.checked, voterCap: capValue() });
  // What this tab last loaded or saved itself. Only differences from it are this tab's edits:
  // another tab's changes that arrive in a response are not.
  let base = poll && { question: poll.question, topSize: poll.topSize, playsOnce: poll.playsOnce, voterCap: poll.voterCap } as ReturnType<typeof settings>;
  let moved = false;
  const edits = () => Object.entries(settings()).filter(([key, value]) =>
    value !== "" && value !== null && value !== base?.[key as keyof typeof base]);

  // One save at a time. Each looks at the form when its turn comes, so it sends the latest values,
  // and again whatever an earlier one failed to save. Resolves false if it fails.
  let saving: Promise<boolean> = Promise.resolve(true);
  function save(): Promise<boolean> {
    return (saving = saving.then(async () => {
      if (!poll) return true;
      try {
        const changes = Object.fromEntries(edits());
        const changed = Object.keys(changes).length > 0;
        if (changed || moved) setSave(t("editorSaving"));
        if (changed) {
          poll = await api<Poll>(`/polls/${poll.id}`, "PATCH", changes);
          Object.assign(base!, changes);
        }
        if (moved) {
          moved = false;
          await api(`/polls/${poll.id}/items/reorder`, "POST", { ids: ready().map((row) => row.item!.id) }).catch((problem) => {
            moved = true;
            throw problem;
          });
        }
        setSave(t("editorSaved"));
        return true;
      } catch (problem) {
        setSave(t("editorNotSavedError", { error: (problem as Error).message }), true);
        return false;
      }
    }));
  }

  let questionTimer = 0;
  function saveQuestion() {
    window.clearTimeout(questionTimer);
    if (!questionValue()) {
      fieldError(question, questionError, t("editorEnterAQuestionVotersSeeItAbove"));
      return;
    }
    void save();
  }
  question.addEventListener("input", () => {
    fieldError(question, questionError, "");
    window.clearTimeout(questionTimer);
    if (poll) questionTimer = window.setTimeout(saveQuestion, 700);
    else update();
  });
  question.addEventListener("change", saveQuestion);

  topInputs.forEach((input) => input.addEventListener("change", () => void save()));
  playsOnce.addEventListener("change", () => void save());
  cap.addEventListener("input", () => fieldError(cap, capError, ""));
  cap.addEventListener("change", () => {
    if (capValue() === null) return fieldError(cap, capError, t("editorEnterAWholeNumberFrom1To"));
    void save();
  });

  kindInputs.forEach((input) =>
    input.addEventListener("change", () => {
      setKind(input.value as Kind);
      update();
    }),
  );

  function setKind(next: Kind) {
    kind = next;
    kindInputs.forEach((input) => (input.checked = input.value === next));
    $("[data-plays-once-row]").hidden = next !== "video";
    $("[data-items-title]").textContent = next === "video" ? t("editorVideos") : t("editorImages");
    fileInput.accept = KINDS[next].mimes.join(",");
  }

  // Draft creation ------------------------------------------------------------

  let creating: Promise<Poll> | null = null;
  function ensurePoll(): Promise<Poll> {
    if (poll) return Promise.resolve(poll);
    if (creating) return creating;
    const submitted = { ...settings(), voterCap: capValue() ?? 50 };
    const typedCap = cap.value;
    creating = api<Poll>("/polls", "POST", { kind, ...submitted })
      .then((created) => {
        poll = created;
        base = submitted;
        if (cap.value === typedCap) cap.value = String(created.voterCap);
        history.replaceState(null, "", `/app/polls/${created.id}`);
        document.title = t("editorEditDraftPairpoll");
        $("[data-title]").textContent = t("editorEditDraft");
        $("[data-kind-hint]").hidden = false;
        $("[data-delete]").hidden = false;
        // Also saves what was edited while the draft was being created.
        void save();
        return created;
      })
      .finally(() => (creating = null));
    return creating;
  }

  // Files ---------------------------------------------------------------------

  const counted = () => rows.filter((row) => row.status !== "error");
  const ready = () => rows.filter((row) => row.status === "ready");
  const pending = () => rows.some((row) => row.status === "queued" || row.status === "uploading");

  function check(file: File): string | undefined {
    const rules = KINDS[kind];
    const other = kind === "image" ? "video" : "image";
    if (!rules.mimes.includes(file.type as never)) {
      if ((KINDS[other].mimes as readonly string[]).includes(file.type)) {
        return t(kind === "image" ? "editorWrongVideo" : "editorWrongImage");
      }
      return t(kind === "image" ? "editorImageType" : "editorVideoType");
    }
    if (file.size > rules.max) return t(kind === "image" ? "editorImageSize" : "editorVideoSize", { size: fileSize(file.size), limit: rules.max / 1_000_000 });
    if (file.size === 0) return t("editorThisFileIsEmpty");
  }

  function addFiles(files: File[]) {
    if (!files.length || !canAdd()) return;
    showError(null);
    // Before the draft exists, the first files decide the kind when they are all the same.
    if (!poll && !rows.length) {
      if (files.every((file) => file.type.startsWith("video/"))) setKind("video");
      else if (files.every((file) => file.type.startsWith("image/"))) setKind("image");
    }
    for (const file of files) {
      let error = check(file);
      if (!error && counted().length >= MAX_ITEMS) error = t(kind === "image" ? "editorImageLimit" : "editorVideoLimit", { limit: MAX_ITEMS });
      const row: Row = { key: crypto.randomUUID(), name: file.name, file, status: error ? "error" : "queued", progress: 0, error };
      if (!error) {
        if (kind === "image") row.preview = URL.createObjectURL(file);
        else {
          row.poster = capturePoster(file);
          void row.poster.then((blob) => {
            if (blob && rows.includes(row)) {
              row.preview = URL.createObjectURL(blob);
              render();
            }
          });
        }
      }
      rows.push(row);
    }
    announce(t("countFilesAdded", { count: files.length }));
    update();
    void pump();
  }

  let pumping = false;
  async function pump() {
    if (pumping) return;
    pumping = true;
    try {
      for (let row = rows.find((r) => r.status === "queued"); row; row = rows.find((r) => r.status === "queued")) {
        await send(row);
      }
    } finally {
      pumping = false;
      if (editorError.textContent === t("editorWaitForTheUploadsToFinish")) showError(null);
      update();
    }
  }

  async function send(row: Row) {
    row.status = "uploading";
    row.progress = 0;
    row.error = undefined;
    update();
    try {
      const target = await ensurePoll();
      // Cancelled while the draft was being created: nothing was sent yet.
      if (!rows.includes(row)) return;
      if (!row.item) {
        const task = upload<Item>(`/polls/${target.id}/items`, row.file!, row.name, (share) => progress(row, share));
        row.abort = task.abort;
        row.item = await task.done;
        row.abort = undefined;
        if (!rows.includes(row)) {
          // Cancelled just as the upload finished: delete the stored file too.
          await api(`/polls/${target.id}/items/${row.item.id}`, "DELETE").catch(() => {});
          return;
        }
      }
      const poster = await row.poster;
      if (poster && !row.item.posterId && rows.includes(row)) {
        // The poster is optional: without it, voters see the video's own first frame.
        row.item = await upload<Item>(`/polls/${target.id}/items/${row.item.id}/poster`, poster, null, () => {}).done.catch(() => row.item!);
      }
      if (!rows.includes(row)) return;
      row.status = "ready";
      row.file = undefined;
      announce(t("editorNameUploaded", { name: row.name }));
    } catch (problem) {
      if (!rows.includes(row)) return;
      const error = problem as ApiError;
      row.status = "error";
      row.error = error.message;
      row.canRetry = !(error instanceof ApiError) || ![400, 409, 411, 413, 415].includes(error.status) || error.code === "poll_changed";
      if (error.code === "poll_limit") showError(error.message);
      announce(t("editorNameFailedToUpload", { name: row.name }));
    }
    update();
  }

  function progress(row: Row, share: number) {
    row.progress = share;
    const element = list.querySelector<HTMLElement>(`[data-key="${row.key}"]`);
    element?.querySelector<HTMLElement>(".progress")?.style.setProperty("--done", String(share));
    const meta = element?.querySelector(".item-meta");
    if (meta) meta.textContent = share < 1 ? t("editorUploadingPercent", { percent: Math.round(share * 100) }) : t("editorSaving");
  }

  async function remove(row: Row) {
    row.abort?.();
    if (row.item && poll) {
      row.busy = true;
      render();
      try {
        await api(`/polls/${poll.id}/items/${row.item.id}`, "DELETE");
      } catch (problem) {
        row.busy = false;
        showError((problem as Error).message);
        render();
        return;
      }
    }
    const index = rows.indexOf(row);
    rows.splice(index, 1);
    if (row.preview) URL.revokeObjectURL(row.preview);
    announce(t("editorNameRemoved", { name: row.name }));
    const next = rows[index] ?? rows[index - 1];
    focusAfter = next ? { key: next.key, action: "remove" } : null;
    update();
    if (!next) pick.focus();
  }

  function move(row: Row, delta: -1 | 1) {
    const order = ready();
    const from = order.indexOf(row);
    const to = from + delta;
    if (!poll || to < 0 || to >= order.length) return;
    const a = rows.indexOf(order[from]);
    const b = rows.indexOf(order[to]);
    [rows[a], rows[b]] = [rows[b], rows[a]];
    focusAfter = { key: row.key, action: delta < 0 ? "up" : "down" };
    render();
    announce(t("editorNameMovedToPositionPosition", { name: row.name, position: to + 1 }));
    moved = true;
    void save();
  }

  // Rendering -----------------------------------------------------------------

  function rowThumb(row: Row) {
    if (row.preview) return h("img", { src: row.preview, alt: "" });
    if (row.item) return thumb(kind, row.item);
    return null;
  }

  function rowMeta(row: Row) {
    if (row.busy) return t("editorRemoving");
    if (row.status === "queued") return t("editorWaitingToUpload");
    if (row.status === "uploading") return row.progress < 1 ? t("editorUploadingPercent", { percent: Math.round(row.progress * 100) }) : t("editorSaving");
    if (row.status === "error") return row.error ?? t("editorTheUploadFailed");
    return fileSize(row.item!.bytes);
  }

  function render() {
    const order = ready();
    const locked = pending();
    let position = 0;
    list.replaceChildren(
      ...rows.map((row) => {
        const isReady = row.status === "ready";
        const index = order.indexOf(row);
        const button = (action: string, label: string, name: keyof typeof ICONS, onclick: () => void, disabled = false) =>
          h("button", { type: "button", class: "icon-btn", "aria-label": `${label}: ${row.name}`, title: label, dataset: { action }, disabled: disabled || row.busy, onclick }, icon(name));
        return h(
          "li",
          { class: `item-row${row.status === "error" ? " is-error" : ""}`, dataset: { key: row.key } },
          h("span", { class: "item-pos", "aria-hidden": "true" }, row.status === "error" ? "" : String(++position)),
          h("span", { class: "frame" }, rowThumb(row)),
          h(
            "div",
            null,
            h("p", { class: "item-name" }, row.name),
            h("p", { class: "item-meta" }, rowMeta(row)),
            row.status === "uploading" && h("div", { class: "progress", style: `--done: ${row.progress}` }, h("span")),
          ),
          h(
            "div",
            { class: "item-actions" },
            isReady && button("up", t("editorMoveUp"), "up", () => move(row, -1), locked || index === 0),
            isReady && button("down", t("editorMoveDown"), "down", () => move(row, 1), locked || index === order.length - 1),
            row.status === "error" && row.canRetry && button("retry", t("editorRetry"), "retry", () => {
              row.status = "queued";
              focusAfter = { key: row.key, action: "remove" };
              update();
              void pump();
            }),
            button("remove", isReady || row.status === "error" ? t("editorRemove") : t("editorCancelUpload"), "remove", () => remove(row)),
          ),
        );
      }),
    );
    if (focusAfter) {
      // Keep focus on the same control after a re-render; fall back to a neighbouring one.
      const { key, action } = focusAfter;
      const candidates = [action, action === "up" ? "down" : "up", "remove"].map((name) =>
        list.querySelector<HTMLButtonElement>(`[data-key="${key}"] [data-action="${name}"]`));
      candidates.find((button) => button && !button.disabled)?.focus();
      focusAfter = null;
    }
  }

  function canAdd() {
    return Boolean(poll || questionValue());
  }

  function update() {
    render();
    const rules = KINDS[kind];
    const total = counted().length;
    const readyCount = ready().length;
    const enabled = canAdd() && total < MAX_ITEMS;
    kindInputs.forEach((input) => (input.disabled = Boolean(poll) || rows.length > 0));
    dropzone.setAttribute("aria-disabled", String(!enabled));
    // Once files are in, the drop area shrinks to one line below the list.
    dropzone.classList.toggle("is-compact", rows.length > 0);
    pick.disabled = !enabled;
    $("[data-drop-label]").textContent = !canAdd()
      ? t("editorEnterTheQuestionFirst")
      : total >= MAX_ITEMS
        ? t(kind === "image" ? "editorMaximumImages" : "editorMaximumVideos", { limit: MAX_ITEMS })
        : t(kind === "image" ? "editorDropImagesHere" : "editorDropVideosHere");
    $("[data-drop-hint]").textContent = t(kind === "image" ? "editorImageHint" : "editorVideoHint", { size: rules.max / 1_000_000, limit: MAX_ITEMS });
    $("[data-items-count]").textContent = total ? t("editorCountOfLimit", { count: total, limit: MAX_ITEMS }) : "";

    let hint = "";
    if (pending()) hint = t("editorWaitForTheUploadsToFinish");
    else if (readyCount < 2) hint = t(kind === "image" ? "editorAddImages" : "editorAddVideos", { count: 2 - readyCount });
    openHint.textContent = hint;
    const openable = Boolean(poll) && !hint;
    openButton.disabled = !openable;
    preview.setAttribute("aria-disabled", String(!openable));
    if (openable) preview.href = `/app/polls/${poll!.id}/preview`;
    else preview.removeAttribute("href");
  }

  pick.addEventListener("click", () => fileInput.click());
  fileInput.addEventListener("change", () => {
    addFiles([...(fileInput.files ?? [])]);
    fileInput.value = "";
  });

  // Files can be dropped anywhere on the page; the drop zone shows that it will take them.
  let dragDepth = 0;
  window.addEventListener("dragenter", (event) => {
    if (!event.dataTransfer?.types.includes("Files")) return;
    dragDepth++;
    dropzone.classList.toggle("is-over", canAdd());
  });
  window.addEventListener("dragleave", () => {
    if (--dragDepth <= 0) {
      dragDepth = 0;
      dropzone.classList.remove("is-over");
    }
  });
  window.addEventListener("dragover", (event) => event.preventDefault());
  window.addEventListener("drop", (event) => {
    event.preventDefault();
    dragDepth = 0;
    dropzone.classList.remove("is-over");
    if (!root.querySelector<HTMLElement>("[data-editing]")!.hidden) addFiles([...(event.dataTransfer?.files ?? [])]);
  });

  window.addEventListener("beforeunload", (event) => {
    if (pending()) event.preventDefault();
  });

  // Actions -------------------------------------------------------------------

  openButton.addEventListener("click", async () => {
    if (!poll) return;
    const target = poll;
    if (!questionValue()) return saveQuestion();
    if (capValue() === null) {
      fieldError(cap, capError, t("editorEnterAWholeNumberFrom1To"));
      return cap.focus();
    }
    const ok = await confirmDialog({
      title: t("editorOpenThisPoll"),
      body: t("editorPeopleCanVoteAsSoonAsYou"),
      confirm: t("editorOpenPoll"),
    });
    if (!ok) return;
    openButton.disabled = true;
    openButton.textContent = t("editorOpening");
    window.clearTimeout(questionTimer);
    await saving;
    try {
      // Open exactly what the page shows: save any setting an autosave missed (a failed
      // autosave leaves `poll` at the server's values), and check the server holds these items.
      const shown = { question: questionValue(), topSize: topValue(), playsOnce: kind === "video" && playsOnce.checked, voterCap: capValue()! };
      const saved = poll!;
      if (Object.entries(shown).some(([key, value]) => saved[key as keyof typeof shown] !== value)) {
        poll = await api<Poll>(`/polls/${target.id}`, "PATCH", shown);
        setSave(t("editorSaved"));
      }
      base = shown;
      await api(`/polls/${target.id}/items/reorder`, "POST", { ids: ready().map((row) => row.item!.id) });
      moved = false;
      showOpened(await api<Poll>(`/polls/${target.id}/open`, "POST"));
    } catch (problem) {
      showError((problem as Error).message);
      openButton.textContent = t("editorOpenPoll");
      update();
    }
  });

  preview.addEventListener("click", async (event) => {
    if (preview.getAttribute("aria-disabled") === "true") return event.preventDefault();
    // A modified click keeps the browser's own behaviour, such as a new tab.
    if (!poll || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const href = preview.href;
    // Preview what the page shows: save it first.
    if (await save()) location.href = href;
    else showError(saveState.textContent);
  });

  $("[data-delete]").addEventListener("click", async () => {
    if (!poll) return;
    const ok = await confirmDialog({
      title: t("editorDeleteThisDraft"),
      body: t("editorTheDraftAndItsFilesWillBe"),
      confirm: t("editorDeleteDraft"),
      danger: true,
    });
    if (!ok) return;
    try {
      await api(`/polls/${poll.id}`, "DELETE");
      location.href = "/app";
    } catch (problem) {
      showError((problem as Error).message);
    }
  });

  function showOpened(opened: Poll) {
    const link = `${location.origin}/p/${opened.code}`;
    const share = "share" in navigator
      ? h("button", {
          type: "button",
          class: "btn btn--secondary",
          onclick: () => navigator.share({ title: opened.question, url: link }).catch(() => {}),
        }, t("editorShare"))
      : null;
    const panel = $("[data-opened]");
    panel.replaceChildren(
      h(
        "div",
        { class: "opened" },
        h("div", { class: "opened-mark" }, sheetStrip(opened.kind, opened.items), sticker()),
        h("h1", { tabindex: "-1" }, t("editorYourPollIsOpen")),
        h("p", null, t("editorSendThisLinkToThePeopleYou")),
        copyField(link, t("editorVotingLink")),
        h("div", { class: "actions" }, share, h("a", { class: "btn btn--secondary", href: `/app/polls/${opened.id}` }, t("editorSeeResults"))),
      ),
    );
    $("[data-editing]").hidden = true;
    panel.hidden = false;
    document.title = t("editorPollOpenPairpoll");
    panel.querySelector("h1")!.focus();
  }

  // Changing the language reloads the page. A draft is saved first; if that fails, the page stays.
  // Before there is a draft, the form is kept in this tab, once, for the same creator.
  let switching = false;
  document.addEventListener("click", async (event) => {
    const link = languageLink(event);
    if (!link) return;
    if (pending() || creating) {
      event.preventDefault();
      showError(t("editorWaitForTheUploadsToFinish"));
      editorError.scrollIntoView({ block: "center" });
      return;
    }
    if (!poll) {
      try {
        sessionStorage.setItem(NEW_POLL_FORM, JSON.stringify({
          account: root.dataset.account, kind, question: question.value, top: topValue(), playsOnce: playsOnce.checked, cap: cap.value,
        }));
      } catch {
        event.preventDefault();
        setSave(t("editorNotSavedYet"), true);
        saveState.scrollIntoView({ block: "center" });
      }
      return;
    }
    event.preventDefault();
    if (!questionValue()) {
      saveQuestion();
      return question.focus();
    }
    if (capValue() === null) {
      fieldError(cap, capError, t("editorEnterAWholeNumberFrom1To"));
      return cap.focus();
    }
    if (switching) return;
    switching = true;
    let saved = await save();
    // Edited meanwhile: save that too.
    while (saved && (edits().length || moved)) saved = await save();
    switching = false;
    if (saved) location.href = link.href;
    else saveState.scrollIntoView({ block: "center" });
  });

  try {
    const kept = JSON.parse(sessionStorage.getItem(NEW_POLL_FORM) ?? "null");
    sessionStorage.removeItem(NEW_POLL_FORM);
    if (!poll && kept?.account === root.dataset.account) {
      kind = kept.kind;
      question.value = kept.question;
      topInputs.forEach((input) => (input.checked = input.value === String(kept.top)));
      playsOnce.checked = kept.playsOnce;
      cap.value = kept.cap;
      cap.dispatchEvent(new Event("change"));
    }
  } catch {
    // No storage or unreadable: start with an empty form.
  }

  setKind(kind);
  update();
}
