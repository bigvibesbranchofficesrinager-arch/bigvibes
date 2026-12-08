import { Star } from "lucide-react";
import { getGoogleReviews } from "@/lib/googleReviews";

function GoogleMark({ className = "size-6" }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={className}>
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2A11.9 11.9 0 0 1 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3a12 12 0 0 1-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

function Stars({ value, className = "size-4" }) {
  return (
    <span className="flex gap-0.5" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`${className} ${i <= Math.round(value) ? "fill-gold text-gold" : "fill-line text-line"}`}
        />
      ))}
    </span>
  );
}

// Shows live data from the Google Places API only. Never shows invented numbers.
export default async function GoogleReviews() {
  const data = await getGoogleReviews();
  const profileUrl = data?.mapsUrl || process.env.NEXT_PUBLIC_GOOGLE_REVIEWS_URL || null;

  if (!data) {
    if (!profileUrl) return null;
    return (
      <section aria-label="Google reviews" className="border-b border-line bg-white">
        <div className="container-x flex flex-col items-start justify-between gap-4 py-8 sm:flex-row sm:items-center">
          <p className="flex items-center gap-3 text-navy">
            <GoogleMark />
            See what travellers say about Big Vibes on Google.
          </p>
          <a href={profileUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline min-h-11">
            Read Google reviews
          </a>
        </div>
      </section>
    );
  }

  const reviews = data.reviews.slice(0, 3);
  const ratingText = data.rating.toFixed(1);

  return (
    <section id="reviews" aria-labelledby="reviews-title" className="section-y border-t border-line bg-white">
      <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,20rem)_1fr] lg:gap-16">
        <div>
          <h2 id="reviews-title" className="text-title">Google reviews</h2>
          <div className="mt-8 flex items-center gap-4">
            <GoogleMark className="size-10" />
            <div>
              <p className="text-5xl leading-none font-bold text-navy">{ratingText}</p>
              <div className="mt-2" role="img" aria-label={`Rated ${ratingText} out of 5`}>
                <Stars value={data.rating} />
              </div>
            </div>
          </div>
          <p className="mt-4 text-muted">
            Based on {data.total.toLocaleString("en-IN")} Google {data.total === 1 ? "review" : "reviews"}
          </p>
          {profileUrl ? (
            <a
              href={profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline mt-8 min-h-11"
            >
              Read all reviews on Google
            </a>
          ) : null}
        </div>

        <ul className="grid gap-5 md:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
          {reviews.map((r) => (
            <li key={r.id} className="flex flex-col rounded-lg border border-line bg-ivory p-6">
              <div role="img" aria-label={`${r.rating} out of 5 stars`}>
                <Stars value={r.rating} />
              </div>
              <blockquote className="mt-4 line-clamp-[8] flex-1 text-[0.9375rem] text-ink">
                {r.text}
              </blockquote>
              <div className="mt-5 flex items-center gap-3 border-t border-line pt-4">
                {r.authorPhoto ? (
                  // Google-hosted avatar; plain <img> keeps attribution as served
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={r.authorPhoto}
                    alt=""
                    width="36"
                    height="36"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="size-9 rounded-full"
                  />
                ) : null}
                <div className="text-sm">
                  {r.authorUrl ? (
                    <a href={r.authorUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-navy hover:underline">
                      {r.author}
                    </a>
                  ) : (
                    <span className="font-semibold text-navy">{r.author}</span>
                  )}
                  {r.time ? <p className="text-muted">{r.time}</p> : null}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
