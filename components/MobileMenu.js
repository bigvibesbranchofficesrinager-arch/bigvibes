"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Mail, Phone, X } from "lucide-react";
import Logo from "@/components/Logo";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { defaultWhatsappMessage, navLinks, site, whatsappLink } from "@/lib/site";

export default function MobileMenu({ open, onClose, linkBase = "" }) {
  const panelRef = useRef(null);
  const reduce = useReducedMotion();

  // Lock background scroll, close on Escape, and keep focus inside the panel.
  useEffect(() => {
    if (!open) return;
    const { body, documentElement } = document;
    const scrollbar = window.innerWidth - documentElement.clientWidth;
    const prevOverflow = body.style.overflow;
    const prevPadding = body.style.paddingRight;
    body.style.overflow = "hidden";
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`;

    const previouslyFocused = document.activeElement;
    const focusTimer = setTimeout(() => panelRef.current?.querySelector("button, a")?.focus(), 50);

    function onKey(e) {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panelRef.current) {
        const items = panelRef.current.querySelectorAll("a, button");
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }
    document.addEventListener("keydown", onKey);

    return () => {
      clearTimeout(focusTimer);
      body.style.overflow = prevOverflow;
      body.style.paddingRight = prevPadding;
      document.removeEventListener("keydown", onKey);
      previouslyFocused?.focus?.();
    };
  }, [open, onClose]);

  // Close if the viewport grows to desktop while open.
  useEffect(() => {
    if (!open) return;
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = (e) => e.matches && onClose();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [open, onClose]);

  const duration = reduce ? 0 : 0.35;

  return (
    <AnimatePresence>
      {open ? (
        <div className="fixed inset-0 z-50 lg:hidden" data-track-location="mobile_menu">
          <motion.div
            className="absolute inset-0 bg-navy/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration }}
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            id="mobile-menu"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="absolute inset-y-0 right-0 flex w-[min(22rem,88vw)] flex-col bg-ivory text-navy shadow-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex h-16 items-center justify-between border-b border-line px-6">
              <Logo />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="-mr-2 inline-flex size-11 items-center justify-center rounded-full"
              >
                <X aria-hidden="true" className="size-6" strokeWidth={1.5} />
              </button>
            </div>

            <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-6 py-4">
              <ul>
                {navLinks.map((link) => (
                  <li key={link.href} className="border-b border-line/70">
                    <a
                      href={`${linkBase}${link.href}`}
                      onClick={onClose}
                      className="block py-4 text-xl font-semibold"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="space-y-3 border-t border-line px-6 pt-5 pb-[calc(1.5rem+env(safe-area-inset-bottom))]">
              <a href={site.phoneHref} onClick={onClose} className="btn btn-navy w-full">
                <Phone aria-hidden="true" className="size-4" /> Call {site.phoneDisplay}
              </a>
              <a
                href={whatsappLink(defaultWhatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className="btn btn-outline w-full"
              >
                <WhatsAppIcon className="size-4" /> WhatsApp us
              </a>
              <a
                href={`mailto:${site.email}`}
                className="flex items-center justify-center gap-2 pt-1 text-sm break-all text-muted"
              >
                <Mail aria-hidden="true" className="size-4 shrink-0" /> {site.email}
              </a>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
