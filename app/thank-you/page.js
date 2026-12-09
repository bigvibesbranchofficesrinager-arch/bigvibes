import Link from "next/link";
import { CheckCircle2, ClipboardList, Home, PhoneCall, Phone, Route } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ThankYouTracker from "@/components/ThankYouTracker";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { site, whatsappLink } from "@/lib/site";

export const metadata = {
  title: "Thank You",
  description: "Your Kashmir holiday enquiry has been sent to Big Vibes Tour and Travels.",
  alternates: { canonical: "/thank-you" },
  // Conversion page: keep it out of search results.
  robots: { index: false, follow: false },
};

const steps = [
  { icon: ClipboardList, title: "We review your details", text: "Our Srinagar team reads your enquiry." },
  { icon: PhoneCall, title: "We call or WhatsApp you", text: "To understand your dates, group and budget." },
  { icon: Route, title: "You get your plan & price", text: "A custom Kashmir itinerary and quotation." },
];

export default function ThankYouPage() {
  return (
    <>
      <ThankYouTracker />
      <Header solid />
      <main className="bg-ivory px-3 py-10 md:px-5 md:py-16" data-track-location="thank_you">
        <div className="mx-auto max-w-3xl overflow-hidden rounded-3xl border border-line bg-white shadow-[0_30px_60px_-40px_rgb(22_48_122/0.5)]">
          <div className="relative isolate overflow-hidden bg-navy px-6 py-10 text-center text-white md:px-12 md:py-12">
            <div aria-hidden="true" className="absolute -top-24 -right-24 -z-10 size-64 rounded-full bg-orange/25 blur-3xl" />
            <span className="mx-auto inline-flex size-16 items-center justify-center rounded-full bg-orange text-navy shadow-[0_0_0_8px_rgb(242_154_31/0.2)]">
              <CheckCircle2 aria-hidden="true" className="size-9" strokeWidth={2} />
            </span>
            <h1 className="mt-6 text-[clamp(1.75rem,1.4rem+1.6vw,2.5rem)] leading-tight text-white">
              Thank you! Your enquiry has been sent.
            </h1>
            <p className="mx-auto mt-3 max-w-lg text-white/80">
              Our team in Srinagar will contact you shortly with your Kashmir holiday quotation.
            </p>
          </div>

          <div className="px-6 py-8 md:px-12 md:py-10">
            <h2 className="text-lg">What happens next</h2>
            <ol className="mt-5 grid gap-4 sm:grid-cols-3">
              {steps.map(({ icon: Icon, title, text }, i) => (
                <li key={title} className="rounded-2xl border border-line bg-ivory p-4">
                  <span className="inline-flex size-10 items-center justify-center rounded-xl bg-orange/15 text-orange">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <p className="mt-3 text-xs font-semibold text-gold-deep">Step {i + 1}</p>
                  <p className="mt-0.5 font-semibold text-navy">{title}</p>
                  <p className="mt-1 text-sm text-muted">{text}</p>
                </li>
              ))}
            </ol>

            <div className="mt-8 rounded-2xl bg-ivory p-5 text-center">
              <p className="font-semibold text-navy">Want a faster reply?</p>
              <p className="mt-1 text-sm text-muted">Message or call us directly.</p>
              <div className="mt-4 flex flex-col justify-center gap-2.5 sm:flex-row">
                <a
                  href={whatsappLink("Hello Big Vibes, I just sent an enquiry on your website for a Kashmir trip.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn min-h-11 bg-[#1f8f4e] text-white hover:bg-[#19773f]"
                >
                  <WhatsAppIcon className="size-[1.125rem]" /> WhatsApp us
                </a>
                <a href={site.phoneHref} className="btn btn-gold min-h-11">
                  <Phone aria-hidden="true" className="size-4" /> Call {site.phoneDisplay}
                </a>
              </div>
            </div>

            <p className="mt-8 text-center">
              <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:underline">
                <Home aria-hidden="true" className="size-4" /> Back to home
              </Link>
            </p>
          </div>
        </div>
      </main>
      <Footer linkBase="/" />
    </>
  );
}
