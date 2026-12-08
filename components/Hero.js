import Image from "next/image";
import { ChevronDown, MapPin } from "lucide-react";
import HeroQuickQuote from "@/components/HeroQuickQuote";
import QuoteButton from "@/components/QuoteButton";
import heroImage from "@/public/images/hero-kashmir-winter.webp";

export default function Hero() {
  return (
    <section id="top" data-track-location="hero" className="bg-white px-3 pb-3 md:px-5 md:pb-5">
      <div className="relative isolate mx-auto flex max-w-[92rem] overflow-hidden rounded-[1.75rem] bg-navy text-white md:min-h-[min(calc(100svh-6.25rem),46rem)] md:rounded-[2.25rem]">
        <Image
          src={heroImage}
          alt="Snow-covered houseboat porch beside Dal Lake with a shikara and snowy mountains in winter"
          fill
          preload
          fetchPriority="high"
          loading="eager"
          placeholder="blur"
          sizes="(min-width: 1472px) 1472px, 100vw"
          className="-z-10 object-cover object-[70%_center] md:object-center"
        />
        {/* Keep the photo bright; shade only where text sits */}
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-navy/45 md:hidden" />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 hidden bg-gradient-to-r from-navy/80 via-navy/40 via-45% to-transparent md:block"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-gradient-to-t from-navy/50 to-transparent"
        />

        <div className="grid w-full min-w-0 grid-cols-[minmax(0,1fr)] items-center gap-10 px-5 pt-12 pb-16 sm:px-8 md:px-12 md:py-16 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-16 lg:px-16">
          <div className="max-w-xl">
            <p className="hero-rise flex items-center gap-3 text-[0.9375rem] text-white/90">
              <span aria-hidden="true" className="h-px w-8 bg-gold" />
              Kashmir holidays, planned from Srinagar
            </p>
            <h1 className="hero-rise mt-4 text-[clamp(2.25rem,1.6rem+2.8vw,3.75rem)] leading-[1.08] text-white [animation-delay:80ms]">
              Explore the Beauty of Kashmir
            </h1>
            <p className="hero-rise mt-5 max-w-md text-white/90 md:text-lg [animation-delay:160ms]">
              Discover unforgettable Kashmir holidays with thoughtfully planned stays, sightseeing and
              local travel assistance.
            </p>
            <div className="hero-rise mt-8 flex flex-col gap-3 sm:flex-row [animation-delay:240ms]">
              <a href="#packages" data-cta="explore_packages" className="btn btn-gold">
                Explore Packages
              </a>
              <QuoteButton cta="get_free_quote" className="btn btn-outline-light bg-white/10 backdrop-blur-sm">
                Get Free Quote
              </QuoteButton>
            </div>
          </div>

          <div className="hero-rise [animation-delay:320ms]">
            <HeroQuickQuote />
          </div>
        </div>

        <a
          href="#packages"
          aria-label="Scroll to packages"
          className="absolute bottom-5 left-1/2 hidden size-11 -translate-x-1/2 items-center justify-center rounded-full border border-white/50 bg-white/15 backdrop-blur-sm transition-colors hover:bg-white/25 md:inline-flex"
        >
          <ChevronDown aria-hidden="true" className="size-5" />
        </a>

        <p className="absolute right-5 bottom-5 hidden items-center gap-1.5 rounded-full bg-navy/40 px-3 py-1.5 text-xs text-white backdrop-blur-sm md:right-8 md:bottom-6 md:flex">
          <MapPin aria-hidden="true" className="size-3.5" />
          Dal Lake, Srinagar
        </p>
      </div>
    </section>
  );
}
