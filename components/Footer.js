import Link from "next/link";
import Logo from "@/components/Logo";
import { packages } from "@/data/packages";
import { navLinks, site } from "@/lib/site";

async function CopyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

export default function Footer({ linkBase = "" }) {
  const heading = "text-base font-bold text-white";
  const list = "mt-4 space-y-2.5 text-[0.9375rem] text-white/70";

  return (
    <footer data-track-location="footer" className="bg-navy-deep text-white">
      <div className="container-x grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr] md:py-20">
        <div>
          <Logo light />
          <p className="mt-5 max-w-xs text-[0.9375rem] text-white/70">
            Customized Kashmir tour packages, hotels and houseboat stays, planned from Srinagar.
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className={heading}>Explore</h2>
          <ul className={list}>
            {navLinks.slice(1).map((l) => (
              <li key={l.href}>
                <a href={`${linkBase}${l.href}`} className="hover:text-gold">{l.label}</a>
              </li>
            ))}
            <li>
              <a href={`${linkBase}#faq`} className="hover:text-gold">FAQs</a>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className={heading}>Kashmir packages</h2>
          <ul className={list}>
            {packages.slice(0, 4).map((p) => (
              <li key={p.slug}>
                <a href={`${linkBase}#packages`} className="hover:text-gold">
                  {p.title.replace("Kashmir ", "").replace(" Package", "")}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className={heading}>Contact</h2>
          <address className={`${list} not-italic`}>
            <p>
              <a href={site.phoneHref} className="hover:text-gold">{site.phoneDisplay}</a>
            </p>
            <p>
              <a href={`https://wa.me/${site.whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="hover:text-gold">
                WhatsApp {site.phoneDisplay}
              </a>
            </p>
            <p className="break-all">
              <a href={`mailto:${site.email}`} className="hover:text-gold">{site.email}</a>
            </p>
            <p>{site.location.display}</p>
          </address>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-3 py-6 text-sm text-white/55 md:flex-row md:items-center md:justify-between">
          <p>
            © <CopyrightYear /> {site.name}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li><Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-white">Terms</Link></li>
            <li><Link href="/photo-credits" className="hover:text-white">Photo credits</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
