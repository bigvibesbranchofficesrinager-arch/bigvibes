"use client";

import { useEffect, useState } from "react";
import { MessageSquareText, Phone } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { defaultWhatsappMessage, site, whatsappLink } from "@/lib/site";
import { openQuote } from "@/lib/quote";

// Mobile-only bottom bar. Body has matching bottom padding (globals.css), and
// the bar hides while a form field is focused so it never covers inputs or
// sits on top of the on-screen keyboard.
export default function FloatingActions({ enquireHref = "#enquiry" }) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const isField = (el) => el?.matches?.("input, textarea, select");
    const onIn = (e) => isField(e.target) && setHidden(true);
    const onOut = () => setTimeout(() => setHidden(isField(document.activeElement)), 0);
    document.addEventListener("focusin", onIn);
    document.addEventListener("focusout", onOut);
    return () => {
      document.removeEventListener("focusin", onIn);
      document.removeEventListener("focusout", onOut);
    };
  }, []);

  const item = "flex flex-1 flex-col items-center justify-center gap-1 py-2.5 text-xs font-semibold";

  return (
    <nav
      aria-label="Quick contact"
      data-track-location="mobile_bar"
      className={`fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md transition-transform duration-300 md:hidden ${
        hidden ? "translate-y-full" : ""
      }`}
    >
      <div className="flex divide-x divide-line">
        <a href={site.phoneHref} className={`${item} text-navy`}>
          <Phone aria-hidden="true" className="size-5" strokeWidth={1.75} />
          Call Now
        </a>
        <a
          href={whatsappLink(defaultWhatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className={`${item} text-navy`}
        >
          <WhatsAppIcon className="size-5" />
          WhatsApp
        </a>
        <a
          href={enquireHref}
          onClick={(e) => openQuote() && e.preventDefault()}
          aria-haspopup="dialog"
          data-cta="mobile_enquire_now" className={`${item} bg-navy text-white`}>
          <MessageSquareText aria-hidden="true" className="size-5" strokeWidth={1.75} />
          Enquire Now
        </a>
      </div>
    </nav>
  );
}
