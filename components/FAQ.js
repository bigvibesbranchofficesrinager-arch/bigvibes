"use client";

import { useId, useState } from "react";
import { Phone, Plus } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { defaultWhatsappMessage, site, whatsappLink } from "@/lib/site";

export default function FAQ({ items }) {
  const [open, setOpen] = useState(0);
  const baseId = useId();

  return (
    <section id="faq" aria-labelledby="faq-title" className="section-y bg-white">
      <div className="container-x grid gap-10 lg:grid-cols-[minmax(0,22rem)_1fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 id="faq-title" className="text-title">
            Kashmir Tour Package FAQs
          </h2>
          <p className="mt-3 text-muted">
            Answers to the questions travellers ask us most before booking.
          </p>

          <div
            data-track-location="faq_help"
            className="relative isolate mt-8 hidden overflow-hidden rounded-2xl bg-navy p-6 text-white lg:block"
          >
            <div
              aria-hidden="true"
              className="absolute -right-16 -bottom-16 -z-10 size-48 rounded-full bg-orange/20 blur-2xl"
            />
            <p className="text-2xl leading-tight font-bold">Still have questions?</p>
            <p className="mt-2 text-sm text-white/75">
              Talk to our team in Srinagar. We reply on call and WhatsApp.
            </p>
            <div className="mt-5 flex flex-col gap-2.5">
              <a href={site.phoneHref} className="btn btn-gold min-h-11 w-full">
                <Phone aria-hidden="true" className="size-4" /> Call {site.phoneDisplay}
              </a>
              <a
                href={whatsappLink(defaultWhatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-light min-h-11 w-full"
              >
                <WhatsAppIcon className="size-[1.125rem]" /> WhatsApp us
              </a>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          {items.map((item, i) => {
            const isOpen = open === i;
            const buttonId = `${baseId}-q${i}`;
            const panelId = `${baseId}-a${i}`;
            return (
              <div
                key={item.question}
                className={`rounded-2xl border transition-[background-color,border-color,box-shadow] duration-300 ${
                  isOpen
                    ? "border-orange/60 bg-white shadow-[0_18px_40px_-26px_rgb(22_48_122/0.35)]"
                    : "border-line bg-ivory hover:border-orange/40"
                }`}
              >
                <h3 className="font-sans text-base tracking-normal">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="flex w-full items-center justify-between gap-5 px-5 py-4 text-left text-[1rem] font-semibold leading-snug text-navy md:px-6 md:py-5 md:text-[1.0625rem]"
                  >
                    <span className="flex items-baseline gap-3">
                      <span aria-hidden="true" className="font-sans text-sm font-semibold text-orange">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {item.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`inline-flex size-9 shrink-0 items-center justify-center rounded-full transition-[background-color,transform,color] duration-300 ${
                        isOpen ? "rotate-45 bg-orange text-navy" : "bg-white text-navy ring-1 ring-line"
                      }`}
                    >
                      <Plus className="size-4" strokeWidth={2} />
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="overflow-hidden" inert={!isOpen}>
                    <p className="px-5 pb-5 pl-[3.25rem] text-[0.9375rem] text-muted md:px-6 md:pb-6 md:pl-[3.6rem]">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}

          <p className="pt-2 text-sm text-muted lg:hidden" data-track-location="faq_help">
            Still have questions?{" "}
            <a href={site.phoneHref} className="font-semibold text-navy underline">
              Call us
            </a>{" "}
            or{" "}
            <a
              href={whatsappLink(defaultWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-navy underline"
            >
              WhatsApp us
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
