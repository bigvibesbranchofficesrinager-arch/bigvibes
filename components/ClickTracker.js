"use client";

import { useEffect } from "react";
import { trackCta, trackLinkClick } from "@/lib/tracking";

// One delegated listener tracks every phone, WhatsApp, email and CTA click,
// so the rest of the page can stay as Server Components.
//   <a href="tel:..." data-track-location="header">           -> phone_click
//   <a href="#enquiry" data-cta="get_free_quote" ...>         -> cta_click
export default function ClickTracker() {
  useEffect(() => {
    function onClick(event) {
      const el = event.target.closest?.("a, button");
      if (!el) return;
      const location =
        el.dataset.trackLocation ||
        el.closest("[data-track-location]")?.dataset.trackLocation ||
        "page";

      if (el.dataset.cta) trackCta(el.dataset.cta, location);
      if (el.tagName === "A") trackLinkClick(el.getAttribute("href") || "", location);
    }
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
