// Search terms from the Google Ads keyword plan, grouped so the page reads
// naturally (no keyword stuffing). Every chip opens the enquiry popup with
// the term as a note; `packageSlug` also pre-selects a matching package.
//
// Left out on purpose: other companies' brand names (Kesari, MakeMyTrip,
// Veena World, SOTC, IRCTC, Thrillophilia...) and claims such as "cheapest"
// or "best". Using them on the landing page risks Google Ads trademark and
// misrepresentation policy problems.
export const searchGroups = [
  {
    id: "trip_type",
    icon: "users",
    title: "By trip type",
    terms: [
      { label: "Kashmir Tour Packages for Family", packageSlug: "family" },
      { label: "Kashmir Tour Packages for Couple", packageSlug: "honeymoon" },
      { label: "Kashmir Honeymoon Packages", packageSlug: "honeymoon" },
      { label: "Kashmir Group Tour Packages" },
      { label: "Kashmir Luxury Tour Packages", packageSlug: "luxury" },
      { label: "Kashmir Budget Tour Packages", packageSlug: "budget" },
      { label: "Kashmir Solo Trip" },
    ],
  },
  {
    id: "duration",
    icon: "calendar",
    title: "By number of days",
    terms: [
      { label: "Kashmir Package 2 Nights 3 Days" },
      { label: "Kashmir Package 3 Nights 4 Days" },
      { label: "Kashmir Package 4 Nights 5 Days" },
      { label: "Kashmir Package 5 Nights 6 Days", packageSlug: "5n6d" },
      { label: "Kashmir Package 6 Nights 7 Days", packageSlug: "6n7d" },
      { label: "Kashmir Package 7 Nights 8 Days" },
      { label: "Kashmir Package 10 Nights 11 Days" },
    ],
  },
  {
    id: "destination",
    icon: "map",
    title: "By destination",
    terms: [
      { label: "Srinagar Tour Packages" },
      { label: "Gulmarg Tour Packages" },
      { label: "Pahalgam Tour Packages" },
      { label: "Srinagar, Gulmarg, Sonmarg & Pahalgam Tour" },
      { label: "Srinagar Local Sightseeing Package" },
      { label: "Kashmir Sightseeing Packages" },
      { label: "Kashmir Hotel & Houseboat Packages" },
    ],
  },
  {
    id: "starting_point",
    icon: "route",
    title: "By starting point",
    terms: [
      { label: "Kashmir Tour Package from Srinagar" },
      { label: "Kashmir Tour Package from Jammu" },
      { label: "Kashmir Package from Katra" },
      { label: "Delhi to Srinagar Tour Package" },
      { label: "Vaishno Devi and Kashmir Tour Package" },
      { label: "Jammu and Kashmir Tour Packages" },
    ],
  },
  {
    id: "plan_price",
    icon: "snow",
    title: "Plan, price & season",
    terms: [
      { label: "Kashmir Tour Package Price" },
      { label: "Kashmir Trip Cost for Couple", packageSlug: "honeymoon" },
      { label: "Kashmir Trip Plan & Itinerary" },
      { label: "Kashmir Itinerary 5 Days" },
      { label: "Kashmir Itinerary 7 Days" },
      { label: "Kashmir Winter Tour Packages" },
      { label: "Kashmir Tour Packages in December" },
    ],
  },
];
