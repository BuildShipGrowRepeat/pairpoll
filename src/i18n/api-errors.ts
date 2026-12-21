import { en } from "./en";
import { messagesFor, type MessageKey } from "./index";
import type { Language } from "./language";

const errors: Record<string, MessageKey[]> = {
  account_not_found: ["apiErrorAccountNotFound"],
  authentication_required: ["apiErrorAuthenticationRequired"],
  device_limit: ["apiErrorDeviceLimit"],
  empty_upload: ["apiErrorEmptyUpload"],
  internal_error: ["apiErrorInternalError"],
  invalid_device_code: ["apiErrorInvalidDeviceCode"],
  invalid_event: ["apiErrorInvalidEvent"],
  invalid_format: ["apiErrorInvalidFormat"],
  invalid_item_order: ["apiErrorInvalidItemOrder"],
  invalid_json: ["apiErrorInvalidJson"],
  invalid_kind: ["apiErrorInvalidKind1", "apiErrorInvalidKind2"],
  invalid_link: ["apiErrorInvalidLink"],
  invalid_offset: ["apiErrorInvalidOffset"],
  invalid_origin: ["apiErrorInvalidOrigin"],
  invalid_plays_once: ["apiErrorInvalidPlaysOnce"],
  invalid_settings: ["apiErrorInvalidSettings"],
  invalid_sharing: ["apiErrorInvalidSharing"],
  invalid_text: ["apiErrorInvalidText1", "apiErrorInvalidText2", "apiErrorInvalidText3", "apiErrorInvalidText4", "apiErrorInvalidText5", "apiErrorInvalidText6"],
  invalid_top_size: ["apiErrorInvalidTopSize"],
  invalid_voter_cap: ["apiErrorInvalidVoterCap"],
  item_limit: ["apiErrorItemLimit"],
  item_not_found: ["apiErrorItemNotFound"],
  items_not_ready: ["apiErrorItemsNotReady"],
  join_limit: ["apiErrorJoinLimit"],
  key_not_found: ["apiErrorKeyNotFound"],
  length_required: ["apiErrorLengthRequired"],
  media_copy_timeout: ["apiErrorMediaCopyTimeout"],
  media_missing: ["apiErrorMediaMissing"],
  media_not_found: ["apiErrorMediaNotFound"],
  media_save_failed: ["apiErrorMediaSaveFailed"],
  method_not_allowed: ["apiErrorMethodNotAllowed"],
  not_found: ["apiErrorNotFound"],
  oauth_grant_not_found: ["apiErrorOauthGrantNotFound"],
  owner_required: ["apiErrorOwnerRequired"],
  poll_changed: ["apiErrorPollChanged1", "apiErrorPollChanged2", "apiErrorPollChanged3", "apiErrorPollChanged4"],
  poll_closed: ["apiErrorPollClosed1", "apiErrorPollClosed2"],
  poll_expired: ["apiErrorPollExpired"],
  poll_frozen: ["apiErrorPollFrozen"],
  poll_full: ["apiErrorPollFull"],
  poll_limit: ["apiErrorPollLimit"],
  poll_not_found: ["apiErrorPollNotFound"],
  poll_not_open: ["apiErrorPollNotOpen1", "apiErrorPollNotOpen2", "apiErrorPollNotOpen3"],
  poster_exists: ["apiErrorPosterExists1", "apiErrorPosterExists2"],
  poster_not_allowed: ["apiErrorPosterNotAllowed"],
  request_too_large: ["apiErrorRequestTooLarge"],
  run_deleted: ["apiErrorRunDeleted"],
  run_not_found: ["apiErrorRunNotFound1", "apiErrorRunNotFound2"],
  session_required: ["apiErrorSessionRequired"],
  storage_full: ["apiErrorStorageFull"],
  too_many_reports: ["apiErrorTooManyReports"],
  turnstile_failed: ["apiErrorTurnstileFailed"],
  unsupported_media: ["apiErrorUnsupportedMedia1", "apiErrorUnsupportedMedia2"],
  upload_limit: ["apiErrorUploadLimit"],
  upload_size_mismatch: ["apiErrorUploadSizeMismatch"],
  upload_too_large: ["apiErrorUploadTooLarge1", "apiErrorUploadTooLarge2"],
  voter_cookie_required: ["apiErrorVoterCookieRequired"],
  voter_state_conflict: ["apiErrorVoterStateConflict1", "apiErrorVoterStateConflict2", "apiErrorVoterStateConflict3", "apiErrorVoterStateConflict4"],
};

// Codes with several existing English messages keep their specific wording.
export function apiErrorMessage(language: Language, code: string, message: string, details?: unknown): string {
  if (language === "en") return message;
  const t = messagesFor(language);
  if (code === "method_not_allowed" && details && typeof details === "object" && "allowed" in details && Array.isArray(details.allowed)) {
    return t("apiErrorMethodNotAllowed", { methods: details.allowed.join(" or ") });
  }
  const keys = errors[code];
  const key = keys?.find((key) => en[key] === message) ?? (keys?.length === 1 ? keys[0] : undefined);
  return key ? t(key) : t("apiErrorInternalError");
}
