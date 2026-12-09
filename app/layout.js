import { Figtree } from "next/font/google";
import Analytics from "@/components/Analytics";
import "./globals.css";
import { googleProfile, site } from "@/lib/site";

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
});

const title = "Kashmir Tour Packages | Family & Honeymoon Trips – Big Vibes";
// Kept under ~155 characters so Google shows it in full.
const description = `Customized Kashmir tour packages from Srinagar: family holidays, honeymoon trips, hotels and Dal Lake houseboats. Rated ${googleProfile.rating.toFixed(1)} on Google. Get a free quote.`;

const keywords = [
  "Kashmir tour packages",
  "Kashmir holiday packages",
  "Kashmir family tour package",
  "Kashmir honeymoon package",
  "Kashmir tour packages for couple",
  "Srinagar tour packages",
  "Gulmarg tour package",
  "Pahalgam tour package",
  "Sonamarg tour",
  "Kashmir houseboat booking",
  "Dal Lake houseboat",
  "Kashmir tour operator in Srinagar",
  "Kashmir tour package price",
  "Kashmir winter tour packages",
  "Jammu and Kashmir tour packages",
];

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s | Big Vibes Tour and Travels" },
  description,
  keywords,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: "travel",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: site.name,
    title,
    description,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Shikara on Dal Lake with snow-covered mountains in winter, Kashmir" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.jpg"] },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  formatDetection: { telephone: false },
  other: {
    "geo.region": "IN-JK",
    "geo.placename": "Srinagar",
  },
};

export const viewport = {
  themeColor: "#16307A",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={figtree.variable}>
      <body>
        <Analytics />
        {children}
      </body>
    </html>
  );
}
