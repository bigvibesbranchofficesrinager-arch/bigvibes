"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Renders only genuine testimonials passed in from data/testimonials.js.
// The page does not render this section at all when the list is empty.
export default function Testimonials({ items = [] }) {
  const trackRef = useRef(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    update();
    const el = trackRef.current;
    el?.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el?.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  function scrollBy(dir) {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector("li");
    const step = card ? card.getBoundingClientRect().width + 20 : el.clientWidth;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  }

  if (!items.length) return null;

  return (
    <section aria-labelledby="testimonials-title" className="section-y bg-white">
      <div className="container-x">
        <div className="flex items-end justify-between gap-6">
          <h2 id="testimonials-title" className="text-title">What our travellers say</h2>
          {items.length > 1 ? (
            <div className="hidden gap-2 sm:flex">
              <button
                type="button"
                onClick={() => scrollBy(-1)}
                disabled={!canPrev}
                aria-label="Previous testimonial"
                className="inline-flex size-11 items-center justify-center rounded-full border border-navy text-navy transition-opacity disabled:opacity-30"
              >
                <ChevronLeft aria-hidden="true" className="size-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollBy(1)}
                disabled={!canNext}
                aria-label="Next testimonial"
                className="inline-flex size-11 items-center justify-center rounded-full border border-navy text-navy transition-opacity disabled:opacity-30"
              >
                <ChevronRight aria-hidden="true" className="size-5" />
              </button>
            </div>
          ) : null}
        </div>

        <ul
          ref={trackRef}
          aria-label="Testimonials"
          className="mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 [scrollbar-width:none] md:mt-16 [&::-webkit-scrollbar]:hidden"
        >
          {items.map((t) => (
            <li
              key={`${t.name}-${t.trip}`}
              className="flex w-[85%] shrink-0 snap-start flex-col rounded-lg border border-line bg-ivory p-7 sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.834rem)]"
            >
              <blockquote className="flex-1 text-lg leading-relaxed font-medium text-navy">
                “{t.quote}”
              </blockquote>
              <div className="mt-6 border-t border-line pt-4 text-sm">
                <p className="font-semibold text-navy">{t.name}</p>
                {t.trip ? <p className="text-muted">{t.trip}</p> : null}
                {t.source ? <p className="text-muted">{t.source}</p> : null}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
