// Opens the enquiry popup (components/QuoteModal.js) with optional prefill:
// { packageSlug, note, travelDate, travellers }.
// Returns false when the popup is not on the page, so callers can fall back
// to their normal link (e.g. scrolling to #enquiry).
export const OPEN_QUOTE_EVENT = "bigvibes:open-quote";
export const QUOTE_DIALOG_ID = "quote-dialog";

export function openQuote(detail = {}) {
  if (typeof window === "undefined" || !document.getElementById(QUOTE_DIALOG_ID)) return false;
  window.dispatchEvent(new CustomEvent(OPEN_QUOTE_EVENT, { detail }));
  return true;
}
