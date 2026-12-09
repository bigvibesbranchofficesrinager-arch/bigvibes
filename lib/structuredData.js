import { googleProfile, site, socialLinks } from "@/lib/site";
import { faqs } from "@/data/faqs";
import { packages } from "@/data/packages";

export function travelAgencySchema() {
  return {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "@id": `${site.url}/#organization`,
    name: site.name,
    alternateName: site.shortName,
    description:
      "Kashmir tour operator in Srinagar planning customized Kashmir tour packages, family holidays, honeymoon trips, hotels and Dal Lake houseboat stays.",
    url: site.url,
    image: `${site.url}/og-image.jpg`,
    logo: `${site.url}/logo.png`,
    telephone: "+91-7780898232",
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.location.street,
      postalCode: site.location.postalCode,
      addressLocality: site.location.locality,
      addressRegion: site.location.region,
      addressCountry: site.location.country,
    },
    hasMap: googleProfile.profileUrl,
    areaServed: { "@type": "Country", name: "India" },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-7780898232",
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: ["en", "hi"],
    },
    // Packages as trips we offer. No prices: they are quoted on request.
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Kashmir Tour Packages",
      itemListElement: packages.map((p) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "TouristTrip",
          name: p.title,
          description: p.description,
          touristType: p.idealFor,
        },
      })),
    },
    sameAs: [
      ...socialLinks.map((s) => s.href),
      ...(process.env.NEXT_PUBLIC_GOOGLE_REVIEWS_URL ? [process.env.NEXT_PUBLIC_GOOGLE_REVIEWS_URL] : []),
    ],
    knowsAbout: ["Srinagar", "Gulmarg", "Pahalgam", "Sonamarg", "Doodhpathri", "Gurez Valley"].map(
      (place) => `${place}, Kashmir`
    ),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: site.name,
    publisher: { "@id": `${site.url}/#organization` },
    inLanguage: "en-IN",
  };
}

export function faqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
