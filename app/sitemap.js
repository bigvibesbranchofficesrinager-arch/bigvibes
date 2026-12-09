import { site } from "@/lib/site";

// Update LAST_UPDATED when page content changes.
const LAST_UPDATED = "2026-12-09";

export default function sitemap() {
  return [
    { url: `${site.url}/`, lastModified: LAST_UPDATED, changeFrequency: "weekly", priority: 1 },
    { url: `${site.url}/privacy-policy`, lastModified: LAST_UPDATED, changeFrequency: "yearly", priority: 0.3 },
    { url: `${site.url}/terms`, lastModified: LAST_UPDATED, changeFrequency: "yearly", priority: 0.3 },
    { url: `${site.url}/photo-credits`, lastModified: LAST_UPDATED, changeFrequency: "yearly", priority: 0.1 },
  ];
}
