import LegalPage from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata = {
  title: "Privacy Policy",
  description:
    "How Big Vibes Tour and Travels, Srinagar, collects, uses and protects the details you share in a Kashmir tour enquiry.",
  alternates: { canonical: "/privacy-policy" },
};

// Plain-language policy written for an Indian travel business (DPDP Act 2023).
// Have it reviewed before publishing, and update it if the website or
// tools used change.
export default function PrivacyPolicyPage() {
  const email = <a href={`mailto:${site.email}`}>{site.email}</a>;
  const phone = <a href={site.phoneHref}>{site.phoneDisplay}</a>;

  return (
    <LegalPage title="Privacy Policy" updated="December 2026">
      <p>
        This policy explains how {site.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;), based in{" "}
        {site.location.display}, collects, uses and protects the personal information you share
        with us through this website, by phone, by email or on WhatsApp. By sending us an enquiry,
        you agree to this policy.
      </p>

      <h2>Information we collect</h2>
      <ul>
        <li>
          <strong>Enquiry form:</strong> your name, mobile number, travel date and any message you
          write. If you choose a package or enter the number of guests, we receive that too.
        </li>
        <li>
          <strong>Calls, email and WhatsApp:</strong> the details you share with us while planning
          your trip, such as travel dates, group size, hotel preferences and pick-up points.
        </li>
        <li>
          <strong>Booking details:</strong> when you confirm a trip, the names of travellers and
          other details our hotel, houseboat and transport partners need.
        </li>
        <li>
          <strong>Website usage:</strong> pages visited, buttons clicked, device and browser type
          and approximate location, collected through cookies and tools such as Google Analytics
          and Google Ads.
        </li>
      </ul>
      <p>
        We do not ask for payment card details on this website, and we do not knowingly collect
        information from children under 18 without a parent or guardian.
      </p>

      <h2>How we use your information</h2>
      <ul>
        <li>To reply to your enquiry and send you a Kashmir tour quotation.</li>
        <li>To plan, book and manage the trip you confirm with us.</li>
        <li>To contact you by call, SMS, email or WhatsApp about your enquiry or booking.</li>
        <li>To measure how our website and advertising perform, and to improve them.</li>
        <li>To meet legal, tax and accounting requirements.</li>
      </ul>
      <p>We do not sell or rent your personal information to anyone.</p>

      <h2>Who we share it with</h2>
      <ul>
        <li>
          <strong>Travel partners:</strong> hotels, houseboats, cab operators and other service
          providers, only the details they need to arrange your trip.
        </li>
        <li>
          <strong>Service providers:</strong> companies that help us run this website and receive
          enquiries, such as our hosting provider, Google (Gmail, Analytics and Ads) and WhatsApp.
        </li>
        <li>
          <strong>Authorities:</strong> when the law requires it, for example for hotel guest
          registration or a lawful request.
        </li>
      </ul>

      <h2>Cookies and advertising</h2>
      <p>
        This website uses cookies from Google to understand visits and to measure enquiries that
        come from our Google Ads. Google may use these cookies to show our ads to people who have
        visited this website. You can block or delete cookies in your browser settings, and you can
        manage Google ad personalisation at{" "}
        <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">
          adssettings.google.com
        </a>
        .
      </p>

      <h2>How long we keep it</h2>
      <p>
        We keep enquiry details for as long as we need them to respond to you and plan your trip,
        and booking records for as long as the law requires. After that we delete them or keep
        them in a form that no longer identifies you.
      </p>

      <h2>How we protect it</h2>
      <p>
        Enquiries are sent over a secure (HTTPS) connection, and only our team can read them. No
        method of sending or storing data online is fully secure, but we take reasonable steps to
        protect your information.
      </p>

      <h2>Your rights</h2>
      <p>
        Under India&rsquo;s Digital Personal Data Protection Act, 2023, you can ask us to tell you
        what information we hold about you, correct or update it, delete it, or withdraw your
        consent for us to use it. Withdrawing consent may mean we cannot complete a booking. To make
        a request, email {email} or call {phone}. We will reply within a reasonable time.
      </p>

      <h2>Complaints</h2>
      <p>
        If you have a concern about how we handle your information, contact us at {email} or{" "}
        {phone} and we will try to resolve it. If you are not satisfied, you can contact the Data
        Protection Board of India.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        We may update this policy when our website or services change. The date at the top of
        this page shows when it was last updated.
      </p>

      <h2>Contact us</h2>
      <p>
        {site.name}
        <br />
        {site.location.display}
        <br />
        Phone and WhatsApp: {phone}
        <br />
        Email: {email}
      </p>
    </LegalPage>
  );
}
