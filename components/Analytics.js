import Script from "next/script";
import ClickTracker from "@/components/ClickTracker";
import { trackingConfig, useGtagFallback } from "@/lib/tracking";

// Loads GTM when NEXT_PUBLIC_GTM_ID is set (recommended: configure GA4,
// Google Ads conversion and Conversion Linker tags inside GTM).
// Without GTM, falls back to gtag.js for GA4 / Google Ads directly.
export default function Analytics() {
  const { gtmId, ga4Id, adsId } = trackingConfig;

  return (
    <>
      {gtmId ? (
        <>
          <Script id="gtm" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`}
          </Script>
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
              title="Google Tag Manager"
            />
          </noscript>
        </>
      ) : null}

      {useGtagFallback ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${ga4Id || adsId}`}
            strategy="afterInteractive"
          />
          <Script id="gtag-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());${
              ga4Id ? `gtag('config','${ga4Id}');` : ""
            }${adsId ? `gtag('config','${adsId}');` : ""}`}
          </Script>
        </>
      ) : null}

      <ClickTracker />
    </>
  );
}
