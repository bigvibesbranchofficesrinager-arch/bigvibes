import Image from "next/image";
import { ChevronDown, MapPin, Star } from "lucide-react";
import GoogleMark from "@/components/GoogleMark";
import HeroQuickQuote from "@/components/HeroQuickQuote";
import QuoteButton from "@/components/QuoteButton";
import heroImage from "@/public/images/hero-kashmir-winter.webp";
import { googleProfile, reviewCountLabel, site } from "@/lib/site";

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
              <span>
                Travel Agency in Srinagar<span className="hidden sm:inline">&nbsp;· Kashmir Holidays</span>
              </span>
            </p>
            <h1 className="hero-rise mt-3 text-[clamp(2rem,1.5rem+2.8vw,3.75rem)] md:mt-4 leading-[1.08] text-white [animation-delay:80ms]">
              Kashmir Tour Packages <span className="text-gold">for Family &amp; Honeymoon</span>
            </h1>
            <p className="hero-rise mt-3 max-w-md text-[0.9375rem] text-white md:mt-5 md:text-lg [animation-delay:160ms]">
              Customized Kashmir holiday packages for families and couples, with hotels, Dal Lake
              houseboats, Gulmarg, Pahalgam and Sonamarg sightseeing, planned by our local team in Srinagar.
            </p>
            <div className="hero-rise mt-6 flex gap-2.5 sm:gap-3 md:mt-8 [animation-delay:240ms]">
              <a href="#packages" data-cta="explore_packages" className="btn btn-gold min-w-0 [text-shadow:none] flex-1 whitespace-nowrap px-3 text-sm sm:flex-none sm:px-7 sm:text-base">
                Explore Packages
              </a>
              <QuoteButton cta="get_free_quote" className="btn btn-outline-light min-w-0 flex-1 whitespace-nowrap bg-white/10 px-3 text-sm backdrop-blur-sm sm:flex-none sm:px-7 sm:text-base">
                Get Free Quote
              </QuoteButton>
            </div>
            <GoogleRatingCard className="hero-rise mt-6 py-2.5 pr-4 pl-3 md:hidden [animation-delay:300ms]" />
          </div>

          <div className="hero-rise hidden md:block [animation-delay:320ms]">
            <GoogleRatingCard compact className="mb-3 w-full justify-between gap-2.5 px-3.5 py-2" />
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

// Google rating card: shown above the quick quote form on desktop and under the
// hero buttons on mobile (where the form is hidden).
function GoogleRatingCard({ className = "", compact = false }) {
  return (
    <a
      href={googleProfile.profileUrl}
      target="_blank"
      rel="noopener noreferrer"
      data-cta="hero_google_rating"
      aria-label={`Rated ${googleProfile.rating.toFixed(1)} out of 5 on Google from ${googleProfile.reviewCount} reviews. Open our Google Business Profile`}
      className={`inline-flex items-center ${compact ? "" : "gap-3"} rounded-2xl bg-white text-navy shadow-lg shadow-navy-deep/20 transition-transform [text-shadow:none] hover:-translate-y-0.5 ${className}`}
    >
      <GoogleMark className={`${compact ? "size-7" : "size-8"} shrink-0`} />
      <span className="text-left leading-tight whitespace-nowrap">
        <span className="flex items-center gap-1.5">
          <span className="text-lg font-bold">{googleProfile.rating.toFixed(1)}</span>
          <span className="flex" aria-hidden="true">
            {[0, 1, 2, 3, 4].map((i) => {
              // Fill each star to match the real rating (4.8 = 4 full + 80%).
              const fill = Math.max(0, Math.min(1, googleProfile.rating - i)) * 100;
              return (
                <span key={i} className="relative size-4">
                  <Star className="absolute inset-0 size-4 fill-line text-line" />
                  <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill}%` }}>
                    <Star className="size-4 fill-[#FBBC04] text-[#FBBC04]" />
                  </span>
                </span>
              );
            })}
          </span>
        </span>
        <span className={`block text-muted ${compact ? "text-[0.6875rem]" : "text-xs"}`}>
          Google Rating · {reviewCountLabel(googleProfile.reviewCount)} reviews
        </span>
      </span>
      <span aria-hidden="true" className="hidden h-8 w-px bg-line sm:block" />
      <span className={`hidden text-left leading-tight whitespace-nowrap text-muted sm:block ${compact ? "text-[0.6875rem]" : "text-xs"}`}>
        Google Business Profile
        <span className="block font-semibold text-navy">{site.location.display}</span>
      </span>
    </a>
  );
}
