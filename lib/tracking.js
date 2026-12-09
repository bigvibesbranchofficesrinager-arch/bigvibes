// Centralised analytics. Everything goes through window.dataLayer so GTM
// (or gtag.js as a fallback) can map events to GA4 and Google Ads.
//
// Events pushed:
//   cta_click        primary CTA clicks          { cta_name, cta_location }
//   phone_click      tel: link clicks            { cta_location }
//   whatsapp_click   wa.me link clicks           { cta_location }
//   email_click      mailto: link clicks         { cta_location }
//   form_start       first interaction with form { form_id }
//   form_error       server/client rejection     { form_id, error_type }
//   generate_lead    ONLY after the API confirms a saved enquiry
//
// Button clicks are never reported as leads. Forms redirect to /thank-you
// after a confirmed enquiry; generate_lead fires there, once, from the lead
// queued in sessionStorage (so direct visits to /thank-you never count).

export const trackingConfig = {
  gtmId: process.env.NEXT_PUBLIC_GTM_ID || "GTM-MDBPGLQK",
  ga4Id: process.env.NEXT_PUBLIC_GA4_ID || "",
  adsId: process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || "",
  adsConversionLabel: process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL || "",
};

// When a GTM container is configured, GTM owns GA4 / Ads tags.
// Without GTM, gtag.js is loaded directly for GA4 and Ads.
export const useGtagFallback =
  !trackingConfig.gtmId && Boolean(trackingConfig.ga4Id || trackingConfig.adsId);

export function pushEvent(event, params = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
}

export function trackCta(name, location) {
  pushEvent("cta_click", { cta_name: name, cta_location: location });
}

// Classifies a clicked link so a single delegated listener can track
// phone, WhatsApp and email clicks anywhere on the page.
export function trackLinkClick(href, location) {
  if (!href) return;
  if (href.startsWith("tel:")) pushEvent("phone_click", { cta_location: location });
  else if (href.includes("wa.me/") || href.includes("api.whatsapp.com"))
    pushEvent("whatsapp_click", { cta_location: location });
  else if (href.startsWith("mailto:")) pushEvent("email_click", { cta_location: location });
}

export function trackLead({ enquiryId, packagePreference, travellers, formId = "enquiry" }) {
  pushEvent("generate_lead", {
    form_id: formId,
    enquiry_id: enquiryId,
    package_preference: packagePreference,
    travellers,
    currency: "INR",
    value: 0,
  });

  // Direct Google Ads conversion only when gtag.js is in use. In GTM mode,
  // create a Google Ads Conversion tag triggered by the generate_lead event.
  if (
    useGtagFallback &&
    trackingConfig.adsId &&
    trackingConfig.adsConversionLabel &&
    typeof window.gtag === "function"
  ) {
    window.gtag("event", "conversion", {
      send_to: `${trackingConfig.adsId}/${trackingConfig.adsConversionLabel}`,
      transaction_id: enquiryId,
    });
  }
}

const LEAD_KEY = "bv_pending_lead";

export function queueLead(lead) {
  try {
    sessionStorage.setItem(LEAD_KEY, JSON.stringify(lead));
  } catch {
    // Storage blocked: report straight away instead.
    trackLead(lead);
  }
}

// Returns the queued lead once and clears it, or null.
export function takeQueuedLead() {
  try {
    const raw = sessionStorage.getItem(LEAD_KEY);
    sessionStorage.removeItem(LEAD_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}
