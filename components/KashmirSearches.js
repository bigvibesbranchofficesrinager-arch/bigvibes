import { ArrowUpRight, CalendarDays, MapPin, Route, Snowflake, Sparkles, Users } from "lucide-react";
import QuoteButton from "@/components/QuoteButton";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { searchGroups } from "@/data/searchGroups";
import { whatsappLink } from "@/lib/site";

const icons = { users: Users, calendar: CalendarDays, map: MapPin, route: Route, snow: Snowflake };

// Keyword-led landing content for Google Ads and search: grouped search
// terms, each opening the enquiry popup with that term filled in.
export default function KashmirSearches() {
  return (
    <section
      id="kashmir-tours"
      aria-labelledby="kashmir-tours-title"
      className="section-y relative isolate overflow-hidden bg-ivory"
    >
      <div
        aria-hidden="true"
        className="absolute -top-40 -right-40 -z-10 size-[28rem] rounded-full bg-orange/10 blur-3xl"
      />
      <div className="container-x">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-end lg:gap-16">
          <div>
            <p className="flex items-center gap-2 text-sm font-semibold text-navy">
              <Sparkles aria-hidden="true" className="size-4 text-orange" />
              Kashmir tour operator in Srinagar
            </p>
            <h2 id="kashmir-tours-title" className="text-title mt-2">
              Kashmir Tour Packages for Every Kind of Trip
            </h2>
          </div>
          <p className="text-muted">
            Family holiday, honeymoon for couples or a group trip: we plan Srinagar, Gulmarg,
            Pahalgam and Sonmarg around your dates and budget. Pick what you are looking for and
            get a free quote.
          </p>
        </div>

        <ul className="m-slider mt-6 grid gap-5 md:mt-10 md:grid-cols-2 lg:grid-cols-3">
          {searchGroups.map((group) => {
            const Icon = icons[group.icon] || MapPin;
            return (
              <li
                key={group.id}
                data-track-location={`keywords_${group.id}`}
                className="flex flex-col rounded-2xl border border-line bg-white p-5 shadow-[0_18px_40px_-32px_rgb(22_48_122/0.4)] transition-[border-color,box-shadow] duration-300 hover:border-orange/40 hover:shadow-[0_24px_50px_-30px_rgb(22_48_122/0.45)] md:p-6"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-orange/15 text-orange">
                    <Icon aria-hidden="true" className="size-5" strokeWidth={1.75} />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-lg leading-tight">{group.title}</h3>
                    <p className="text-xs text-muted">{group.terms.length} options</p>
                  </div>
                </div>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.terms.map((term) => (
                    <li key={term.label}>
                      <QuoteButton
                        packageSlug={term.packageSlug}
                        note={`Interested in: ${term.label}`}
                        cta="keyword_search"
                        className="group inline-flex items-center gap-1 rounded-full border border-line bg-ivory/70 py-1.5 pr-2.5 pl-3.5 text-[0.8125rem] font-medium text-navy transition-colors hover:border-orange hover:bg-orange/10"
                      >
                        {term.label}
                        <ArrowUpRight
                          aria-hidden="true"
                          className="size-3.5 text-navy/40 transition-colors group-hover:text-orange"
                        />
                      </QuoteButton>
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}

          <li
            data-track-location="keywords_custom"
            className="relative isolate flex flex-col justify-between overflow-hidden rounded-2xl bg-navy p-6 text-white md:p-7"
          >
            <div
              aria-hidden="true"
              className="absolute -right-20 -bottom-20 -z-10 size-56 rounded-full bg-orange/25 blur-3xl"
            />
            <div>
              <p className="text-sm font-semibold text-orange">Custom Kashmir trip</p>
              <h3 className="mt-2 text-2xl leading-tight text-white">
                Can&apos;t find your trip? Tell us your plan.
              </h3>
              <p className="mt-3 text-sm text-white/75">
                Share your dates, number of travellers and the places you want to see. We will
                plan the package and send you the price.
              </p>
            </div>
            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row lg:flex-col xl:flex-row">
              <QuoteButton
                packageSlug="custom"
                note="I want a custom Kashmir trip."
                cta="keyword_custom_quote"
                className="btn btn-gold min-h-11 flex-1"
              >
                Get Free Quote
              </QuoteButton>
              <a
                href={whatsappLink("Hello Big Vibes, I want to plan a custom Kashmir trip.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-light min-h-11 flex-1"
              >
                <WhatsAppIcon className="size-[1.125rem]" /> WhatsApp
              </a>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
