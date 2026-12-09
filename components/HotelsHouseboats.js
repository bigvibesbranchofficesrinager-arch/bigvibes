import Image from "next/image";
import QuoteButton from "@/components/QuoteButton";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { stays } from "@/data/stays";
import { whatsappLink } from "@/lib/site";

// Desktop mosaic: featured houseboat on the left (2x2), luxury wide on the
// top right, premium and deluxe side by side below it.
const layout = [
  "lg:col-span-2 lg:row-span-2",
  "lg:col-span-2",
  "lg:col-span-1",
  "lg:col-span-1",
];

function StayCard({ stay, featured, className }) {
  const waMessage = `Hello Big Vibes, I'd like options for ${stay.title} in Kashmir.`;
  return (
    <li
      data-track-location={`stay_${stay.slug}`}
      className={`group relative isolate flex min-h-[17rem] overflow-hidden rounded-2xl bg-navy ${
        featured ? "sm:col-span-2 sm:min-h-[22rem]" : ""
      } ${className}`}
    >
      <Image
        src={stay.image}
        alt={stay.imageAlt}
        fill
        sizes={featured ? "(min-width: 1024px) 640px, 100vw" : "(min-width: 1024px) 640px, (min-width: 640px) 50vw, 100vw"}
        className="-z-10 object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-deep/90 via-navy-deep/55 via-55% to-navy-deep/5"
      />

      {stay.badge ? (
        <span className="absolute top-4 left-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-navy shadow-sm">
          {stay.badge}
        </span>
      ) : null}

      <div className="mt-auto w-full p-5 md:p-6">
        <h3 className={`leading-tight text-white ${featured ? "text-[1.75rem] md:text-[2.25rem]" : "text-[1.375rem]"}`}>
          {stay.title}
        </h3>
        <p className={`mt-1.5 text-white/85 ${featured ? "max-w-md md:text-[1.0625rem]" : "line-clamp-2 text-sm"}`}>
          {stay.description}
        </p>
        {stay.amenities.length ? (
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {stay.amenities.map((a) => (
              <li key={a} className="rounded-full bg-white/15 px-2.5 py-1 text-xs text-white backdrop-blur-sm">
                {a}
              </li>
            ))}
          </ul>
        ) : null}

        <div className="mt-4 flex items-center gap-2">
          <QuoteButton
            note={`Interested in: ${stay.title}`}
            cta="stay_check_availability"
            className={`btn btn-gold min-h-10 px-4 text-sm ${featured ? "md:min-h-11 md:px-5" : ""}`}
          >
            Check availability
          </QuoteButton>
          <a
            href={whatsappLink(waMessage)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Ask about ${stay.title} on WhatsApp`}
            className="inline-flex size-10 items-center justify-center rounded-full border border-white/40 bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20"
          >
            <WhatsAppIcon className="size-[1.125rem]" />
          </a>
        </div>
      </div>
    </li>
  );
}

export default function HotelsHouseboats() {
  return (
    <section id="stays" aria-labelledby="stays-title" className="section-y bg-ivory">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2 id="stays-title" className="text-title">
              Hotels &amp; Houseboats in Kashmir
            </h2>
            <p className="mt-3 text-muted">
              Houseboats, hotels and resorts chosen to suit your dates and budget.
            </p>
          </div>
          <QuoteButton
            note="Please suggest hotel and houseboat options for my trip."
            cta="stays_enquire"
            className="btn btn-outline min-h-11 self-start sm:self-auto"
          >
            Enquire about stays
          </QuoteButton>
        </div>

        <ul className="m-slider mt-6 grid gap-4 sm:grid-cols-2 md:mt-10 lg:auto-rows-[16.5rem] lg:grid-cols-4 lg:gap-5">
          {stays.map((stay, i) => (
            <StayCard key={stay.slug} stay={stay} featured={i === 0} className={`lg:min-h-0 ${layout[i] || ""}`} />
          ))}
        </ul>
      </div>
    </section>
  );
}
