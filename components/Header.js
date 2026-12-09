"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Menu, Phone } from "lucide-react";
import dynamic from "next/dynamic";
import Logo from "@/components/Logo";
import { navLinks, site } from "@/lib/site";

// The menu (and framer-motion with it) loads only when first needed.
const loadMenu = () => import("@/components/MobileMenu");
const MobileMenu = dynamic(loadMenu, { ssr: false });

export default function Header({ solid = false }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuLoaded, setMenuLoaded] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const linkBase = solid ? "/" : "";

  return (
    <>
      <header
        data-track-location="header"
        className={`sticky top-0 z-40 bg-white/90 text-navy backdrop-blur-md transition-shadow duration-300 ${
          scrolled ? "shadow-[0_1px_0_var(--color-line),0_8px_24px_-18px_rgb(22_48_122/0.35)]" : ""
        }`}
      >
        <div className="mx-auto flex h-[4.5rem] w-full max-w-[92rem] items-center justify-between gap-6 px-4 md:h-20 md:px-8">
          <Link href={`${linkBase}#top`} className="shrink-0" aria-label={`${site.name} home`}>
            <Logo />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1 rounded-full border border-line bg-ivory/80 p-1.5 text-[0.9375rem] shadow-[0_6px_20px_-14px_rgb(22_48_122/0.4)]">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={`${linkBase}${link.href}`}
                    className="block rounded-full px-4 py-2 transition-colors hover:bg-white hover:text-navy"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a href={site.phoneHref} className="btn btn-gold hidden min-h-11 px-5 sm:inline-flex">
              <Phone aria-hidden="true" className="size-4" />
              Call Now
            </a>
            <button
              type="button"
              onClick={() => {
                setMenuLoaded(true);
                setMenuOpen(true);
              }}
              onPointerEnter={loadMenu}
              onTouchStart={loadMenu}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="-mr-1 inline-flex size-11 items-center justify-center rounded-full border border-line lg:hidden"
            >
              <Menu aria-hidden="true" className="size-5" strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </header>
      {menuLoaded ? <MobileMenu open={menuOpen} onClose={closeMenu} linkBase={linkBase} /> : null}
    </>
  );
}
