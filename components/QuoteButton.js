"use client";

import { openQuote } from "@/lib/quote";

// Opens the enquiry popup, pre-selecting a package or adding a note.
// Without JavaScript (or without the popup on the page) the link falls back
// to scrolling to the enquiry section.
// Tracking is handled by ClickTracker through the data-cta attribute.
export const SELECT_EVENT = "bigvibes:prefill-enquiry";

export default function QuoteButton({ packageSlug, note, cta = "get_quote", href = "#enquiry", className, children }) {
  function onClick(e) {
    if (openQuote({ packageSlug, note })) e.preventDefault();
  }

  return (
    <a href={href} onClick={onClick} data-cta={cta} aria-haspopup="dialog" className={className}>
      {children}
    </a>
  );
}
