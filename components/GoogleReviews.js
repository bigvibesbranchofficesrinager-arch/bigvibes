import { ExternalLink, MapPin, Navigation, Phone, Star } from "lucide-react";
import { getGoogleReviews } from "@/lib/googleReviews";
import { googleProfile, site } from "@/lib/site";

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

// Google-style yellow stars, with a partly filled last star for e.g. 4.8.
function Stars({ value, className = "size-5" }) {
  return (
    <span className="flex gap-0.5" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((i) => {
        const fill = Math.max(0, Math.min(1, value - (i - 1)));
        return (
          <span key={i} className="relative inline-block">
            <Star className={`${className} fill-line text-line`} />
            {fill > 0 ? (
              <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
                <Star className={`${className} fill-[#FBBC04] text-[#FBBC04]`} />
              </span>
            ) : null}
          </span>
        );
      })}
    </span>
  );
}

// Lightweight map illustration (pure CSS/SVG, no Google Maps embed) so the
// page stays fast. "Get directions" opens the real listing in Google Maps.
function MapPanel() {
  return (
    <div className="relative isolate flex min-h-[11rem] flex-col justify-end overflow-hidden bg-navy p-5 text-white md:min-h-0 md:p-6">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-60 [background-image:linear-gradient(rgb(255_255_255/0.07)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.07)_1px,transparent_1px)] [background-size:2rem_2rem]"
      />
      <svg aria-hidden="true" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 -z-10 size-full">
        <path d="M-20 150 C80 130 140 190 230 150 S360 70 430 100" fill="none" stroke="rgb(255 255 255 / 0.18)" strokeWidth="14" />
        <path d="M250 -20 C270 80 240 160 300 230 S350 300 340 330" fill="none" stroke="rgb(255 255 255 / 0.12)" strokeWidth="8" />
        <ellipse cx="80" cy="280" rx="120" ry="50" fill="rgb(111 168 255 / 0.18)" />
      </svg>
      <div aria-hidden="true" className="absolute top-6 right-8">
        <span className="absolute top-1/2 left-1/2 size-14 -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full bg-orange/30 [animation-duration:2.4s] motion-reduce:hidden" />
        <MapPin className="relative size-10 fill-orange text-navy drop-shadow-lg" strokeWidth={1.5} />
      </div>

      <p className="text-xs font-semibold tracking-wide text-orange uppercase">Visit our office</p>
      <p className="mt-1 leading-snug font-semibold">Munawara Abad, {site.location.locality}</p>
      <a
        href={googleProfile.directionsUrl}
        target="_blank"
        rel="noopener noreferrer"
        data-cta="gmb_directions"
        className="btn btn-gold mt-3.5 min-h-10 self-start px-5 text-sm"
      >
        <Navigation aria-hidden="true" className="size-4" /> Get directions
      </a>
    </div>
  );
}

// Google Business Profile section. Uses live Places API data when configured,
// otherwise the snapshot in lib/site.js copied from the real profile.
export default async function GoogleReviews() {
  const live = await getGoogleReviews();
  const rating = live?.rating ?? googleProfile.rating;
  const total = live?.total ?? googleProfile.reviewCount;
  const profileUrl = live?.mapsUrl || googleProfile.profileUrl;
  const reviews = live?.reviews.slice(0, 3) || [];
  const ratingText = rating.toFixed(1);

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-title"
      data-track-location="google_profile"
      className="bg-ivory py-8 md:py-10"
    >
      <div className="container-x">
        <h2 id="reviews-title" className="sr-only">
          Big Vibes Tour and Travels on Google: rated {ratingText} out of 5
        </h2>

        <div className="grid overflow-hidden rounded-3xl border border-line bg-white shadow-[0_24px_50px_-34px_rgb(22_48_122/0.45)] md:grid-cols-[minmax(0,1fr)_minmax(0,19rem)]">
          <div className="p-5 md:p-7">
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
              <div className="flex min-w-0 items-center gap-3">
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-2xl bg-ivory ring-1 ring-line">
                  <GoogleMark className="size-6" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-lg leading-tight md:text-xl">{site.name}</h3>
                  <p className="text-sm text-muted">{googleProfile.category}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <p className="text-[2.75rem] leading-none font-bold tracking-tight text-navy">{ratingText}</p>
                <div>
                  <div role="img" aria-label={`Rated ${ratingText} out of 5 on Google`}>
                    <Stars value={rating} className="size-5" />
                  </div>
                  <a
                    href={profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cta="gmb_review_count"
                    className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-[#1a5dd8] hover:underline"
                  >
                    {total.toLocaleString("en-IN")} Google reviews
                    <ExternalLink aria-hidden="true" className="size-3.5" />
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-5 flex flex-col gap-4 border-t border-line pt-5 lg:flex-row lg:items-center lg:justify-between">
              <p className="flex items-start gap-2 text-sm text-ink">
                <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-orange" />
                <span>{site.location.full}</span>
              </p>
              <div className="flex shrink-0 gap-2.5">
                <a
                  href={profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cta="gmb_read_reviews"
                  className="btn btn-navy min-h-10 flex-1 px-4 text-sm whitespace-nowrap sm:flex-none"
                >
                  <GoogleMark className="size-4 rounded-full bg-white p-px" /> Read reviews
                </a>
                <a href={site.phoneHref} data-cta="gmb_call" className="btn btn-outline min-h-10 px-4 text-sm">
                  <Phone aria-hidden="true" className="size-4" /> Call
                </a>
              </div>
            </div>
            {!live ? (
              <p className="mt-3 text-xs text-muted">Rating as shown on Google, {googleProfile.asOf}.</p>
            ) : null}
          </div>

          <MapPanel />
        </div>

        {reviews.length ? (
          <ul className="m-slider mt-5 grid gap-5 md:grid-cols-3">
            {reviews.map((r) => (
              <li key={r.id} className="flex flex-col rounded-2xl border border-line bg-white p-6">
                <div role="img" aria-label={`${r.rating} out of 5 stars`}>
                  <Stars value={r.rating} className="size-4" />
                </div>
                <blockquote className="mt-4 line-clamp-[8] flex-1 text-[0.9375rem] text-ink">{r.text}</blockquote>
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
        ) : null}
      </div>
    </section>
  );
}
