import { site } from "@/lib/site";

export default function manifest() {
  return {
    name: site.name,
    short_name: site.shortName,
    description: "Kashmir tour packages, hotels and houseboats, planned from Srinagar.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#16307A",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
