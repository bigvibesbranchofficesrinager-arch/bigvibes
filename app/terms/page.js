import LegalPage from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata = {
  title: "Terms and Conditions",
  description: "Terms for using the Big Vibes Tour and Travels website and requesting Kashmir tour quotations.",
  alternates: { canonical: "/terms" },
};

// Template text. Add your booking, payment and cancellation terms before publishing.
export default function TermsPage() {
  return (
    <LegalPage title="Terms and Conditions" updated="December 2026">
      <p>
        By using this website you agree to these terms. Please read them together with our{" "}
        <a href="/privacy-policy">Privacy Policy</a>.
      </p>
      <h2>Enquiries and quotations</h2>
      <p>
        Submitting an enquiry does not confirm a booking. Quotations depend on availability,
        travel dates and the services you choose, and are valid for the period stated in the
        quotation.
      </p>
      <h2>Bookings, payments and cancellations</h2>
      <p>
        Payment schedules, cancellation charges and refund terms are shared with your quotation
        and apply once you confirm a booking.
      </p>
      <h2>Website content</h2>
      <p>
        Package descriptions and images on this website are for general information. Final
        itineraries, inclusions and prices are those stated in your confirmed quotation.
      </p>
      <h2>Contact</h2>
      <p>
        Questions about these terms can be sent to <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </LegalPage>
  );
}
