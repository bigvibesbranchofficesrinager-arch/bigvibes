import Image from "next/image";
import { CalendarDays, ChevronDown, MapPin, SlidersHorizontal, Users } from "lucide-react";
import QuoteButton from "@/components/QuoteButton";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { formatPrice } from "@/data/packages";
import { whatsappLink } from "@/lib/site";

export default function PackageCard({ pkg }) {
  const price = formatPrice(pkg.price, { unit: false });
  const hasDestinations = pkg.destinations.length > 0;
  const hasInclusions = pkg.inclusions.length > 0;
  const waMessage = `Hello Big Vibes, I'm interested in the ${pkg.title}. Please share the details and price.`;

  return (
    <article
      data-track-location={`package_${pkg.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-[0_1px_3px_rgb(22_48_122/0.08),0_14px_32px_-12px_rgb(22_48_122/0.28)] transition-[box-shadow,transform] duration-300 hover:-translate-y-1 hover:shadow-[0_2px_6px_rgb(22_48_122/0.1),0_28px_50px_-20px_rgb(22_48_122/0.45)]"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-ivory">
        <Image
          src={pkg.image}
          alt={pkg.imageAlt}
          fill
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-navy-deep/85 via-navy-deep/25 via-40% to-transparent" />

        <div className="absolute inset-x-4 top-4 flex items-start justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-navy shadow-sm">
            <CalendarDays aria-hidden="true" className="size-3.5 text-orange" />
            {pkg.duration || "Flexible duration"}
          </span>
          {pkg.tag ? (
            <span className="rounded-full bg-navy/60 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
              {pkg.tag}
            </span>
          ) : null}
        </div>

        <div className="absolute inset-x-5 bottom-4">
          <h3 className="text-[1.3125rem] leading-tight text-white">{pkg.title}</h3>
          <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.8125rem] text-white/85">
            {pkg.idealFor ? (
              <span className="inline-flex items-center gap-1.5">
                <Users aria-hidden="true" className="size-3.5" /> {pkg.idealFor}
              </span>
            ) : null}
            <span className="inline-flex items-center gap-1.5">
              <SlidersHorizontal aria-hidden="true" className="size-3.5" /> Customizable
            </span>
          </p>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="line-clamp-2 text-sm text-muted">{pkg.description}</p>

        {pkg.places?.length ? (
          <p className="mt-3 flex items-center gap-1.5 text-xs text-navy">
            <MapPin aria-hidden="true" className="size-3.5 shrink-0 text-orange" />
            <span className="truncate">
              <span className="text-muted">Can include: </span>
              {pkg.places.join(", ")}
            </span>
          </p>
        ) : null}

        <div className="mt-auto">
          <details className="group/details mt-4 border-t border-line pt-3">
            <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold text-navy [&::-webkit-details-marker]:hidden">
              View Details
              <ChevronDown
                aria-hidden="true"
                className="size-4 transition-transform group-open/details:rotate-180"
              />
            </summary>
            <dl className="mt-3 space-y-3 text-sm">
              <div>
                <dt className="font-medium text-navy">Destinations covered</dt>
                <dd className="mt-0.5 text-muted">
                  {hasDestinations
                    ? pkg.destinations.join(", ")
                    : "Planned around your travel days and the places you choose."}
                </dd>
              </div>
              <div>
                <dt className="font-medium text-navy">Key inclusions</dt>
                {hasInclusions ? (
                  <dd className="mt-1">
                    <ul className="list-disc space-y-1 pl-5 text-muted marker:text-orange">
                      {pkg.inclusions.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </dd>
                ) : (
                  <dd className="mt-0.5 text-muted">Listed in your personalised quotation.</dd>
                )}
              </div>
            </dl>
          </details>

          <div className="mt-3 flex items-center justify-between gap-3 border-t border-line pt-3">
            <div className="leading-tight">
              {price ? (
                <>
                  <p className="text-xs text-muted">Starting from</p>
                  <p className="mt-0.5 whitespace-nowrap text-navy">
                    <span className="text-[1.375rem] font-bold tracking-tight">{price}</span>
                    <span className="text-xs text-muted"> /person</span>
                  </p>
                </>
              ) : (
                <>
                  <p className="text-xs text-muted">Price per person</p>
                  <p className="font-semibold text-navy">On request</p>
                </>
              )}
            </div>
            <div className="flex items-center gap-2">
              <a
                href={whatsappLink(waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Ask about the ${pkg.title} on WhatsApp`}
                className="inline-flex size-11 items-center justify-center rounded-full border border-line text-[#1f8f4e] transition-colors hover:border-[#1f8f4e] hover:bg-[#1f8f4e]/5"
              >
                <WhatsAppIcon className="size-5" />
              </a>
              <QuoteButton packageSlug={pkg.slug} cta="package_get_quote" className="btn btn-gold min-h-11 px-5">
                Get Quote
              </QuoteButton>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
