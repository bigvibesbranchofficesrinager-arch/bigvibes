import Image from "next/image";
import { ChevronDown, MapPin, Star } from "lucide-react";
import HeroQuickQuote from "@/components/HeroQuickQuote";
import QuoteButton from "@/components/QuoteButton";
import heroImage from "@/public/images/hero-kashmir-winter.webp";
import { googleProfile } from "@/lib/site";

export default function Hero() {
  return (
    <section id="top" data-track-location="hero" className="bg-white md:px-5 md:pb-5">
      <div className="relative isolate mx-auto flex max-w-[92rem] overflow-hidden bg-navy text-white md:min-h-[min(calc(100svh-6.25rem),46rem)] md:rounded-[2.25rem]">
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
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-navy-deep/70 via-navy-deep/60 to-navy-deep/75 md:hidden" />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 hidden bg-gradient-to-r from-navy-deep/90 via-navy-deep/70 via-45% to-navy-deep/5 md:block"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-gradient-to-t from-navy-deep/60 to-transparent"
        />

        <div className="grid w-full min-w-0 grid-cols-[minmax(0,1fr)] items-center gap-10 px-5 pt-8 pb-9 sm:px-8 md:px-12 md:py-16 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-16 lg:px-16">
          <div className="max-w-xl [text-shadow:0_2px_12px_rgb(14_31_82/0.55)]">
            <p className="hero-rise flex items-center gap-3 text-[0.9375rem] font-medium text-white">
              <span aria-hidden="true" className="h-px w-8 bg-gold" />
              Kashmir holidays, planned from Srinagar
            </p>
            <h1 className="hero-rise mt-3 text-[clamp(2rem,1.5rem+2.8vw,3.75rem)] md:mt-4 leading-[1.08] text-white [animation-delay:80ms]">
              Explore the Beauty of Kashmir
            </h1>
            <p className="hero-rise mt-3 max-w-md text-[0.9375rem] text-white md:mt-5 md:text-lg [animation-delay:160ms]">
              Discover unforgettable Kashmir holidays with thoughtfully planned stays, sightseeing and
              local travel assistance.
            </p>
            <div className="hero-rise mt-6 flex gap-2.5 sm:gap-3 md:mt-8 [animation-delay:240ms]">
              <a href="#packages" data-cta="explore_packages" className="btn btn-gold min-w-0 [text-shadow:none] flex-1 whitespace-nowrap px-3 text-sm sm:flex-none sm:px-7 sm:text-base">
                Explore Packages
              </a>
              <QuoteButton cta="get_free_quote" className="btn btn-outline-light min-w-0 flex-1 whitespace-nowrap bg-white/10 px-3 text-sm backdrop-blur-sm sm:flex-none sm:px-7 sm:text-base">
                Get Free Quote
              </QuoteButton>
            </div>
            <a
              href="#reviews"
              data-cta="hero_google_rating"
              className="hero-rise mt-5 inline-flex items-center gap-2 rounded-full bg-white/95 py-1.5 [text-shadow:none] pr-3.5 pl-2 text-sm text-navy shadow-sm transition-colors hover:bg-white [animation-delay:300ms]"
            >
              <span className="inline-flex size-6 items-center justify-center rounded-full bg-[#FBBC04]">
                <Star aria-hidden="true" className="size-3.5 fill-white text-white" />
              </span>
              <span className="font-bold">{googleProfile.rating.toFixed(1)}</span>
              <span className="text-muted">
                on Google · {googleProfile.reviewCount} reviews
              </span>
            </a>
          </div>

          <div className="hero-rise hidden md:block [animation-delay:320ms]">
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
