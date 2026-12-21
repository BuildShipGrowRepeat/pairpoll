// A header menu (theme, language) is a popover: the browser closes it on Escape and on a click outside.
// It sits in the top layer, so place it under its button, right edges aligned.
export function headerMenu(name: string) {
  const root = document.documentElement;
  const menu = document.querySelector<HTMLElement>(`#${name}-menu`);
  const toggle = document.querySelector<HTMLButtonElement>(`[popovertarget="${name}-menu"]`);
  if (!menu || !toggle || !("popover" in menu)) return null;

  menu.addEventListener("beforetoggle", (event) => {
    if ((event as ToggleEvent).newState !== "open") return;
    const box = toggle.getBoundingClientRect();
    menu.style.top = `${box.bottom + window.scrollY + 8}px`;
    menu.style.right = `${root.clientWidth - box.right}px`;
  });

  // Its place is stale after a resize or rotation, so close it.
  window.addEventListener("resize", () => {
    if (menu.matches(":popover-open")) menu.hidePopover();
  });
  return menu;
}
