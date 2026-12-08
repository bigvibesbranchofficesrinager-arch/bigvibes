import { Search } from "lucide-react";
import PackageCard from "@/components/PackageCard";
import QuoteButton from "@/components/QuoteButton";
import { packages, popularSearches } from "@/data/packages";

export default function Packages() {
  return (
    <section id="packages" aria-labelledby="packages-title" className="section-y bg-white">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2 id="packages-title" className="text-title">
              Kashmir Tour Packages
            </h2>
            <p className="mt-3 text-muted">
              Family, honeymoon and holiday packages, tailored to your dates and budget.
            </p>
          </div>
          <QuoteButton
            note="Please share the Kashmir tour package price for my dates."
            cta="packages_ask_price"
            className="btn btn-outline min-h-11 self-start sm:self-auto"
          >
            Ask for package price
          </QuoteButton>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 md:mt-10 lg:gap-7">
          {packages.map((pkg) => (
            <PackageCard key={pkg.slug} pkg={pkg} />
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-line bg-ivory p-6 md:p-8">
          <h3 className="flex items-center gap-2.5 font-sans text-base font-semibold tracking-normal text-navy">
            <Search aria-hidden="true" className="size-4 text-orange" />
            Popular searches
          </h3>
          <ul className="mt-4 flex flex-wrap gap-2.5" data-track-location="popular_searches">
            {popularSearches.map((term) => (
              <li key={term}>
                <QuoteButton
                  note={`Interested in: ${term}`}
                  cta="popular_search"
                  className="inline-flex rounded-full border border-line bg-white px-4 py-2 text-sm text-navy transition-colors hover:border-orange hover:text-navy"
                >
                  {term}
                </QuoteButton>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
