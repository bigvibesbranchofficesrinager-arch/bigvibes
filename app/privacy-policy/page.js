import LegalPage from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata = {
  title: "Privacy Policy",
  description: "How Big Vibes Tour and Travels collects and uses the details you share in a travel enquiry.",
  alternates: { canonical: "/privacy-policy" },
};

// Template text. Have it reviewed before publishing.
export default function PrivacyPolicyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="December 2026">
      <p>
        This policy explains how {site.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) handles the
        information you share with us through this website.
      </p>
      <h2>Information we collect</h2>
      <ul>
        <li>Details you enter in the enquiry form: name, mobile number, travel date, number of travellers, package preference and message.</li>
        <li>Information you share when you call, email or message us on WhatsApp.</li>
        <li>Usage data collected through cookies and analytics tools such as Google Analytics and Google Ads, including pages visited and buttons clicked.</li>
      </ul>
      <h2>How we use it</h2>
      <ul>
        <li>To respond to your enquiry and prepare a travel quotation.</li>
        <li>To arrange and manage bookings you confirm with us.</li>
        <li>To measure and improve our website and advertising.</li>
      </ul>
      <p>We do not sell your personal information.</p>
      <h2>Sharing</h2>
      <p>
        We share booking details with hotels, houseboats, transport providers and other partners
        only as needed to arrange your trip, and with service providers that help us run this
        website.
      </p>
      <h2>Cookies</h2>
      <p>
        This website may use cookies from Google for analytics and advertising measurement. You can
        block or delete cookies in your browser settings.
      </p>
      <h2>Your choices</h2>
      <p>
        To access, correct or delete the information you have shared with us, contact us at{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a> or call{" "}
        <a href={site.phoneHref}>{site.phoneDisplay}</a>.
      </p>
    </LegalPage>
  );
}
