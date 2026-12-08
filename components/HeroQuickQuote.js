"use client";

import { CalendarDays, Package, Users } from "lucide-react";
import { SELECT_EVENT } from "@/components/QuoteButton";
import { packageOptions } from "@/data/packages";
import { LIMITS } from "@/lib/validation";
import { openQuote } from "@/lib/quote";

// Quick start in the hero. It does not submit a lead: it opens the enquiry
// popup with these choices filled in, which collects name and mobile.
function setMinToday(el) {
  if (!el) return;
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  el.min = d.toISOString().slice(0, 10);
}

export default function HeroQuickQuote() {
  function onSubmit(e) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const detail = {
      packageSlug: form.get("package") || undefined,
      travelDate: form.get("date") || undefined,
      travellers: form.get("travellers") || undefined,
    };
    if (openQuote(detail)) return;
    // Fallback: prefill the section form and scroll to it.
    window.dispatchEvent(
      new CustomEvent(SELECT_EVENT, {
        detail,
      })
    );
    document.getElementById("enquiry")?.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => document.getElementById("enq-name")?.focus({ preventScroll: true }), 600);
  }

  const field =
    "h-12 w-full min-w-0 rounded-full border-0 bg-white pr-4 pl-11 text-[0.9375rem] text-ink outline-none focus:ring-2 focus:ring-gold";
  const icon = "pointer-events-none absolute top-1/2 left-4 size-[1.125rem] -translate-y-1/2 text-navy/60";

  return (
    <form
      onSubmit={onSubmit}
      aria-labelledby="quick-quote-title"
      className="rounded-3xl border border-white/25 bg-navy/35 p-6 text-center shadow-[0_30px_60px_-30px_rgb(0_0_0/0.6)] backdrop-blur-md md:p-7"
    >
      <p id="quick-quote-title" className="text-xl leading-tight font-bold text-white md:text-2xl">
        Plan your Kashmir trip
      </p>
      <p className="mt-1.5 text-sm text-white/80">Tell us the basics. We&apos;ll prepare your quote.</p>

      <div className="mt-5 space-y-3 text-left">
        <label className="relative block">
          <span className="sr-only">Package</span>
          <Package aria-hidden="true" className={icon} />
          <select
            name="package"
            defaultValue=""
            className={`${field} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23142B3B%22 stroke-width=%221.5%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:1.1rem] bg-[right_1rem_center] bg-no-repeat pr-10`}
          >
            <option value="">Choose a package</option>
            {packageOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </label>
        <label className="relative block">
          <span className="sr-only">Travel date</span>
          <CalendarDays aria-hidden="true" className={icon} />
          <input ref={setMinToday} name="date" type="date" aria-label="Travel date" className={field} />
        </label>
        <label className="relative block">
          <span className="sr-only">Number of guests</span>
          <Users aria-hidden="true" className={icon} />
          <input
            name="travellers"
            type="number"
            inputMode="numeric"
            min={1}
            max={LIMITS.travellersMax}
            placeholder="Number of guests"
            className={field}
          />
        </label>
      </div>

      <button type="submit" data-cta="hero_quick_quote" className="btn btn-gold mt-5 w-full">
        Get Free Quote
      </button>
    </form>
  );
}
