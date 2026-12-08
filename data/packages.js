// Central package data.
//
// IMPORTANT: Prices, durations, routes and inclusions must come from Big Vibes.
// Fields left as `null` or `[]` are rendered as "on request" style fallbacks,
// so nothing unconfirmed is shown to visitors. Fill them in once confirmed.
//
//   price:        e.g. { amount: 18999, unit: "per person" }   (INR)
//   duration:     e.g. "4 Nights / 5 Days"
//   destinations: places the confirmed itinerary covers
//   inclusions:   e.g. ["Hotel stay", "Breakfast & dinner", "Private cab", "Shikara ride"]
//   tag, idealFor: short card labels
//   places:       places the traveller can choose to include (suggestions,
//                 shown as "Places you can include", not a fixed itinerary)

export const packages = [
  {
    slug: "family",
    tag: "Family",
    idealFor: "Families & groups",
    title: "Kashmir Family Tour Package",
    duration: null,
    description:
      "A Kashmir family tour package at a relaxed pace for parents, children and grandparents, with comfortable stays and sightseeing planned around your group.",
    places: ["Srinagar", "Gulmarg", "Pahalgam"],
    destinations: [],
    inclusions: [],
    price: { amount: null, unit: "per person" }, // <- write the price here, e.g. amount: 14999
    image: "/images/pkg-family.webp",
    imageAlt: "Kashmir family tour package: Lidder river at Betaab Valley, Pahalgam",
  },
  {
    slug: "honeymoon",
    tag: "Honeymoon",
    idealFor: "Couples",
    title: "Kashmir Honeymoon Package",
    duration: null,
    description:
      "Kashmir honeymoon packages for couples, with houseboat evenings on Dal Lake, shikara rides and unhurried days in the meadows.",
    places: ["Dal Lake", "Gulmarg", "Pahalgam"],
    destinations: [],
    inclusions: [],
    price: { amount: null, unit: "per person" }, // <- write the price here, e.g. amount: 14999
    image: "/images/pkg-honeymoon.webp",
    imageAlt: "Kashmir honeymoon package: shikara among houseboats on Dal Lake, Srinagar",
  },
  {
    slug: "luxury",
    tag: "Luxury",
    idealFor: "Premium travellers",
    title: "Kashmir Luxury Tour Package",
    duration: null,
    description:
      "Premium hotels, resorts and luxury houseboats with private transfers, for travellers who want every detail of their Kashmir holiday looked after.",
    places: ["Srinagar", "Gulmarg", "Pahalgam", "Sonamarg"],
    destinations: [],
    inclusions: [],
    price: { amount: null, unit: "per person" }, // <- write the price here, e.g. amount: 14999
    image: "/images/pkg-luxury.webp",
    imageAlt: "Kashmir luxury tour package: Krishansar Lake near Sonamarg",
  },
  {
    slug: "budget",
    tag: "Budget",
    idealFor: "Value travellers",
    title: "Kashmir Budget Tour Package",
    duration: null,
    description:
      "An affordable Kashmir tour package with clean, well-located stays and the main sightseeing in Srinagar, Gulmarg and Pahalgam.",
    places: ["Srinagar", "Gulmarg", "Pahalgam"],
    destinations: [],
    inclusions: [],
    price: { amount: null, unit: "per person" }, // <- write the price here, e.g. amount: 14999
    image: "/images/pkg-budget.webp",
    imageAlt: "Kashmir budget tour package: green meadows of Gulmarg",
  },
  {
    slug: "5n6d",
    tag: "Classic Kashmir",
    idealFor: "First-time visitors",
    title: "Kashmir 5 Nights 6 Days Package",
    duration: "5 Nights / 6 Days",
    description:
      "Six days for Srinagar, Gulmarg and Pahalgam, with time for a Dal Lake houseboat stay and no rushing between valleys.",
    places: ["Srinagar", "Gulmarg", "Pahalgam", "Sonamarg"],
    destinations: [],
    inclusions: [],
    price: { amount: null, unit: "per person" }, // <- write the price here, e.g. amount: 14999
    image: "/images/pkg-5n6d.webp",
    imageAlt: "Kashmir 5 nights 6 days package: shikara past houseboats on Dal Lake",
  },
  {
    slug: "6n7d",
    tag: "Complete Kashmir",
    idealFor: "Unhurried travellers",
    title: "Kashmir 6 Nights 7 Days Package",
    duration: "6 Nights / 7 Days",
    description:
      "A fuller week in Kashmir, adding quieter meadows like Doodhpathri to the classic Srinagar, Gulmarg, Pahalgam and Sonamarg route.",
    places: ["Srinagar", "Gulmarg", "Pahalgam", "Sonamarg", "Doodhpathri"],
    destinations: [],
    inclusions: [],
    price: { amount: null, unit: "per person" }, // <- write the price here, e.g. amount: 14999
    image: "/images/pkg-6n7d.webp",
    imageAlt: "Kashmir 6 nights 7 days package: meadows of Doodhpathri",
  },
];

export const packageOptions = [
  ...packages.map((p) => ({ value: p.slug, label: p.title })),
  { value: "custom", label: "Custom itinerary" },
  { value: "not-sure", label: "Not sure yet" },
];

// Search phrases shown as "Popular searches" under the packages grid.
export const popularSearches = [
  "Kashmir Tour Packages",
  "Kashmir Holiday Packages",
  "Kashmir Family Tour Packages",
  "Kashmir Honeymoon Packages",
  "Kashmir Packages for Couple",
  "Srinagar Tour Packages",
  "Gulmarg Tour Package",
  "Pahalgam Tour Package",
  "Kashmir Houseboat Booking",
  "Kashmir Tour Package Price",
];

export function formatPrice(price) {
  if (!price || typeof price.amount !== "number") return null;
  const amount = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price.amount);
  return price.unit ? `${amount} ${price.unit}` : amount;
}
