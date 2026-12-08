import { cacheLife } from "next/cache";

// Fetches the business's real rating, review count and reviews from the
// official Google Places API (New). Requires server-only env vars:
//   GOOGLE_PLACES_API_KEY, GOOGLE_PLACE_ID
// Returns null when not configured or on error, and the section hides itself.
export async function getGoogleReviews() {
  "use cache";
  cacheLife("days");

  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;
  if (!apiKey || !placeId) return null;

  try {
    const res = await fetch(
      `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}?languageCode=en`,
      {
        headers: {
          "X-Goog-Api-Key": apiKey,
          "X-Goog-FieldMask": "rating,userRatingCount,reviews,googleMapsUri",
        },
      }
    );
    if (!res.ok) {
      console.error("[google-reviews] Places API error", res.status);
      return null;
    }
    const place = await res.json();
    if (typeof place.rating !== "number" || !place.userRatingCount) return null;

    return {
      rating: place.rating,
      total: place.userRatingCount,
      mapsUrl: place.googleMapsUri || null,
      reviews: (place.reviews || [])
        .filter((r) => r.text?.text)
        .map((r) => ({
          id: r.name,
          rating: r.rating,
          text: r.text.text,
          time: r.relativePublishTimeDescription || "",
          author: r.authorAttribution?.displayName || "Google user",
          authorUrl: r.authorAttribution?.uri || null,
          authorPhoto: r.authorAttribution?.photoUri || null,
        })),
    };
  } catch (error) {
    console.error("[google-reviews] fetch failed", error);
    return null;
  }
}
