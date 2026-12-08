// Central business details. Edit here and every component picks it up.
export const site = {
  name: "Big Vibes Tour and Travels",
  shortName: "Big Vibes",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.bigvibestourandtravels.com").replace(/\/$/, ""),
  phoneDisplay: "+91 77808 98232",
  phoneHref: "tel:+917780898232",
  whatsappNumber: "917780898232",
  email: "bigvibesbranchofficesrinager@gmail.com",
  location: {
    locality: "Srinagar",
    region: "Jammu and Kashmir",
    country: "IN",
    display: "Srinagar, Kashmir",
  },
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
