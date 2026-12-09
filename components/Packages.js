import PackageCard from "@/components/PackageCard";
import QuoteButton from "@/components/QuoteButton";
import { packages } from "@/data/packages";

export default function Packages() {
  return (
    <section id="packages" aria-labelledby="packages-title" className="bg-white pt-14 pb-10 md:pt-[4.5rem] md:pb-12">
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
      </div>
    </section>
  );
}
