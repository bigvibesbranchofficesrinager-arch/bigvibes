import { Figtree } from "next/font/google";
import Analytics from "@/components/Analytics";
import "./globals.css";
import { site } from "@/lib/site";

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
});

const title = "Kashmir Tour Packages | Family & Honeymoon Trips – Big Vibes";
const description =
  "Explore Kashmir with Big Vibes Tour and Travels. Discover customized Kashmir tour packages, family holidays, honeymoon trips, hotels and houseboat stays. Get your free quote today!";

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s | Big Vibes Tour and Travels" },
  description,
  applicationName: site.name,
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
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport = {
  themeColor: "#142B3B",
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
