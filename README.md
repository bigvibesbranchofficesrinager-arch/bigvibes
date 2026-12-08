# Big Vibes Tour and Travels: Kashmir landing page

A Next.js 16 (App Router, JavaScript) landing page for Kashmir tour packages, built for Google Ads traffic, WhatsApp and call enquiries.

## Run locally

```bash
npm install
cp .env.example .env.local   # then fill in values
npm run dev                  # http://localhost:3000
npm run build && npm start   # production check
```

In development, if no enquiry delivery channel is set, submissions are logged to the terminal and reported as successful. **In production the form returns an error until a delivery channel is set**, so no lead is ever counted without being delivered.

## Before going live

| What | Where |
| --- | --- |
| Site URL (canonical, sitemap, OG) | `NEXT_PUBLIC_SITE_URL` |
| Enquiry delivery (at least one) | `RESEND_API_KEY` + `ENQUIRY_TO_EMAIL` + `ENQUIRY_FROM_EMAIL`, and/or `ENQUIRY_WEBHOOK_URL` |
| Package prices, durations, routes, inclusions | `data/packages.js` (empty fields show "Price on request" etc.) |
| Real Google rating and reviews | `GOOGLE_PLACES_API_KEY` + `GOOGLE_PLACE_ID` (Places API New). Without them the section is hidden, or shows a link if `NEXT_PUBLIC_GOOGLE_REVIEWS_URL` is set |
| Genuine testimonials | `data/testimonials.js` (section hidden while empty) |
| Verified hotel amenities, partner photos | `data/stays.js`, `public/images/stay-*.webp` |
| Privacy policy and terms | `app/privacy-policy/page.js`, `app/terms/page.js` (template text, needs review) |
| Logo | `components/Logo.js` (typographic wordmark for now) |

Business phone, WhatsApp and email live in `lib/site.js`.

## Tracking (Google Tag Manager)

Set `NEXT_PUBLIC_GTM_ID`. All events are pushed to `window.dataLayer` from `lib/tracking.js`:

| dataLayer event | When | Params |
| --- | --- | --- |
| `generate_lead` | **Only after `/api/enquiry` confirms delivery** | `enquiry_id`, `package_preference`, `travellers` |
| `phone_click` | Any `tel:` link | `cta_location` |
| `whatsapp_click` | Any `wa.me` link | `cta_location` |
| `email_click` | Any `mailto:` link | `cta_location` |
| `cta_click` | Primary CTAs (Explore Packages, Get Free Quote, Get Quote, etc.) | `cta_name`, `cta_location` |
| `form_start` | First focus in the enquiry form | `form_id` |
| `form_error` | Client or server rejection | `form_id`, `error_type` |

In GTM create:

1. **Conversion Linker** tag, trigger: All Pages.
2. **Google tag (GA4)** with your measurement ID, trigger: Initialization – All Pages.
3. **GA4 Event** tags for the events above (Custom Event triggers), passing the parameters as Data Layer Variables.
4. **Google Ads Conversion Tracking** tag with your conversion ID/label, trigger: Custom Event `generate_lead`. Set Transaction ID to the `enquiry_id` Data Layer Variable for de-duplication.
5. Optional secondary Ads conversions for `phone_click` / `whatsapp_click`. Keep them as *secondary* so clicks are never optimised as leads.

Without GTM, setting `NEXT_PUBLIC_GA4_ID` / `NEXT_PUBLIC_GOOGLE_ADS_ID` / `NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL` loads gtag.js directly, and the Ads conversion fires on `generate_lead` only.

## Enquiry API (`app/api/enquiry/route.js`)

- Same validation as the client (`lib/validation.js`): Indian mobile numbers (6–9 start, optional +91/0), future travel date, 1–50 travellers, known package.
- Spam protection: hidden honeypot field, minimum fill time, same-origin check, body size limit, per-IP rate limit (in-memory, best effort per instance).
- Responds `{ ok: true, enquiryId }` only when email or webhook delivery succeeds.

## Images

Photos are from Wikimedia Commons (CC BY / BY-SA / CC0) and are credited on `/photo-credits`, which is linked in the footer. Keep that page if you keep these photos. Hotel and resort images are representative Kashmir stays, not specific partner properties. Replace them with your own photos when available, and update `data/photoCredits.js`.

## Structure

```
app/          layout, page, sitemap, robots, api/enquiry, privacy-policy, terms, photo-credits
components/   one file per section, plus Analytics/ClickTracker (tracking) and QuoteButton (form prefill)
data/         packages, faqs, stays, testimonials, photoCredits
lib/          site config, tracking, validation, googleReviews, structuredData
```
