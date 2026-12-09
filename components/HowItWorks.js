import { CalendarCheck, FileText, Send } from "lucide-react";
import QuoteButton from "@/components/QuoteButton";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { defaultWhatsappMessage, whatsappLink } from "@/lib/site";

const steps = [
  {
    icon: Send,
    title: "Send your enquiry",
    text: "Share your travel dates, group size and preferences.",
  },
  {
    icon: FileText,
    title: "Get your custom itinerary",
    text: "Receive your personalized Kashmir tour plan and quotation.",
  },
  {
    icon: CalendarCheck,
    title: "Confirm your journey",
    text: "Finalize your booking and get ready for Kashmir.",
  },
];

export default function HowItWorks() {
  return (
    <section
      aria-labelledby="how-title"
      data-track-location="how_it_works"
      className="section-y relative isolate overflow-hidden bg-navy text-white"
    >
      {/* soft glow for depth */}
      <div
        aria-hidden="true"
        className="absolute -top-40 -right-32 -z-10 size-[28rem] rounded-full bg-orange/15 blur-3xl"
      />

      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <h2 id="how-title" className="text-title text-white">
              How to book your Kashmir tour
            </h2>
            <p className="mt-3 text-white/75">
              Three simple steps, by form, phone or WhatsApp.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <QuoteButton cta="how_get_quote" className="btn btn-gold min-h-11">
              Get Free Quote
            </QuoteButton>
            <a
              href={whatsappLink(defaultWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-light min-h-11"
            >
              <WhatsAppIcon className="size-[1.125rem]" /> WhatsApp us
            </a>
          </div>
        </div>

        <ol className="m-slider mt-8 grid gap-5 md:mt-12 md:grid-cols-3 md:gap-6">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <li
              key={title}
              className="relative rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm transition-colors hover:border-orange/50 hover:bg-white/[0.07] md:p-7"
            >
              <div className="flex items-center justify-between">
                <span className="relative inline-flex size-14 items-center justify-center rounded-full bg-orange text-navy shadow-[0_0_0_6px_rgb(22_48_122),0_0_0_7px_rgb(242_154_31/0.35)]">
                  <Icon aria-hidden="true" className="size-6" strokeWidth={1.75} />
                </span>
                <span className="text-4xl leading-none font-bold text-white/15" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <p className="mt-6 text-xs font-semibold text-orange">Step {i + 1}</p>
              <h3 className="mt-1.5 text-[1.375rem] leading-snug text-white">{title}</h3>
              <p className="mt-2 text-[0.9375rem] text-white/70">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
