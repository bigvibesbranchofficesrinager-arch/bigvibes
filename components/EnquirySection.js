import Image from "next/image";
import { Check, Mail, Phone } from "lucide-react";
import EnquiryForm from "@/components/EnquiryForm";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { defaultWhatsappMessage, site, whatsappLink } from "@/lib/site";

const promises = [
  "Free, personalised Kashmir holiday quotation",
  "Itinerary planned around your dates and group",
  "Reply on call or WhatsApp",
];

export default function EnquirySection() {
  const contacts = [
    { icon: Phone, label: "Call us", value: site.phoneDisplay, href: site.phoneHref },
    {
      icon: WhatsAppIcon,
      label: "WhatsApp",
      value: site.phoneDisplay,
      href: whatsappLink(defaultWhatsappMessage),
      external: true,
    },
    { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
  ];

  return (
    <section
      id="enquiry"
      aria-labelledby="enquiry-title"
      data-track-location="enquiry_section"
      className="bg-white px-3 py-3 md:px-5 md:py-5"
    >
      <div className="relative isolate mx-auto max-w-[92rem] overflow-hidden rounded-[1.75rem] bg-navy text-white md:rounded-[2.25rem]">
        <Image
          src="/images/enquiry-bg.webp"
          alt=""
          fill
          sizes="(min-width: 1472px) 1472px, 100vw"
          className="-z-10 object-cover object-center opacity-45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/90 to-navy/55"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-40 -left-32 -z-10 size-[26rem] rounded-full bg-orange/15 blur-3xl"
        />

        <div className="grid grid-cols-[minmax(0,1fr)] gap-10 px-5 py-10 sm:px-8 md:px-12 md:py-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,33rem)] lg:gap-16 lg:px-16">
          <div className="lg:self-center">
            <h2 id="enquiry-title" className="max-w-lg text-title text-white">
              Plan Your Kashmir Holiday With Big Vibes
            </h2>
            <p className="mt-4 max-w-md text-white/80 md:text-lg">
              Tell us about your trip and receive a customized Kashmir holiday quotation.
            </p>

            <ul className="mt-6 space-y-2.5">
              {promises.map((p) => (
                <li key={p} className="flex items-center gap-3 text-[0.9375rem] text-white/90">
                  <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-orange text-navy">
                    <Check aria-hidden="true" className="size-3.5" strokeWidth={3} />
                  </span>
                  {p}
                </li>
              ))}
            </ul>

            <ul className="mt-7 grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2">
              {contacts.map(({ icon: Icon, label, value, href, external }, i) => (
                <li key={label} className={`min-w-0 ${i === 2 ? "sm:col-span-2" : ""}`}>
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="flex items-center gap-3.5 rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-3 backdrop-blur-sm transition-colors hover:border-orange/60 hover:bg-white/10"
                  >
                    <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-orange">
                      <Icon aria-hidden="true" className="size-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs text-white/60">{label}</span>
                      <span className="block truncate font-semibold text-white">{value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <EnquiryForm />
        </div>
      </div>
    </section>
  );
}
