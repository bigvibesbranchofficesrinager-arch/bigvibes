"use client";

import { useLayoutEffect } from "react";
import { takeQueuedLead, trackLead } from "@/lib/tracking";

// Runs on the thank-you page:
// 1. Opens the page at the top. Forms navigate here with { scroll: false },
//    so the old scroll position (often far down the home page) is reset here
//    instantly, without the smooth-scroll animation.
// 2. Fires generate_lead (and the Google Ads conversion) once, only when a
//    form on this site just confirmed an enquiry. Direct visits and refreshes
//    do not count as leads.
export default function ThankYouTracker() {
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    const lead = takeQueuedLead();
    if (lead?.enquiryId) trackLead(lead);
  }, []);
  return null;
}
