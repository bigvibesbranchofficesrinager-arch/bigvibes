// Central business details. Edit here and every component picks it up.
export const socialLinks = [
  { name: "Facebook", href: "https://www.facebook.com/share/1KCzDHRqjs/" },
  { name: "Instagram", href: "https://www.instagram.com/big_vibes_tour_and_travels/" },
  { name: "YouTube", href: "https://www.youtube.com/@rameezmir5097" },
];

export const site = {
  name: "Big Vibes Tour and Travels",
  shortName: "Big Vibes",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.bigvibestourandtravels.com").replace(/\/$/, ""),
  phoneDisplay: "+91 77808 98232",
  phoneHref: "tel:+917780898232",
  whatsappNumber: "917780898232",
  email: "bigvibesbranchofficesrinager@gmail.com",
  location: {
    // Written exactly as on the Google Business Profile (keeps name/address consistent for local SEO).
    street: "Rather Complex, Ist Floor, Munawara Abad",
    locality: "Srinagar",
    region: "Jammu and Kashmir",
    postalCode: "190001",
    country: "IN",
    display: "Srinagar, Kashmir",
  },
};

site.location.full = `${site.location.street}, ${site.location.locality}, ${site.location.region} ${site.location.postalCode}`;

// Google Business Profile. The rating and count below are a snapshot copied
// from the profile; update them now and then (or set GOOGLE_PLACES_API_KEY +
// GOOGLE_PLACE_ID to show live numbers instead). Never round them up.
const mapsQuery = encodeURIComponent(`${site.name}, ${site.location.street}, ${site.location.locality}`);
export const googleProfile = {
  rating: 4.8,
  reviewCount: 106,
  asOf: "December 2026",
  category: "Tour operator in Srinagar, Jammu & Kashmir",
  profileUrl:
    process.env.NEXT_PUBLIC_GOOGLE_REVIEWS_URL || `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`,
  directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`,
};

export function whatsappLink(message) {
  const base = `https://wa.me/${site.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const defaultWhatsappMessage =
  "Hello Big Vibes, I would like a quote for a Kashmir holiday.";

export const navLinks = [
  { label: "Home", href: "#top" },
  { label: "Packages", href: "#packages" },
  { label: "Hotels & Houseboats", href: "#stays" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#enquiry" },
];

// Rounds a review count down for display, e.g. 106 -> "100+", 245 -> "200+".
export function reviewCountLabel(count) {
  return count >= 100 ? `${Math.floor(count / 100) * 100}+` : String(count);
}
