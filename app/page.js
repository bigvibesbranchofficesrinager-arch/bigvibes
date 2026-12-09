import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import Packages from "@/components/Packages";
import GoogleReviews from "@/components/GoogleReviews";
import HotelsHouseboats from "@/components/HotelsHouseboats";
import HowItWorks from "@/components/HowItWorks";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import EnquirySection from "@/components/EnquirySection";
import KashmirSearches from "@/components/KashmirSearches";
import FloatingActions from "@/components/FloatingActions";
import QuoteModal from "@/components/QuoteModal";
import Footer from "@/components/Footer";
import { faqs } from "@/data/faqs";
import { testimonials } from "@/data/testimonials";
import { JsonLd, faqSchema, travelAgencySchema, websiteSchema } from "@/lib/structuredData";

export default function HomePage() {
  return (
    <>
      <JsonLd data={[travelAgencySchema(), websiteSchema(), faqSchema()]} />
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <Packages />
        <GoogleReviews />
        <HotelsHouseboats />
        <HowItWorks />
        <WhyChooseUs />
        {testimonials.length > 0 ? <Testimonials items={testimonials} /> : null}
        <FAQ items={faqs} />
        <EnquirySection />
        <KashmirSearches />
      </main>
      <Footer />
      <FloatingActions />
      <QuoteModal />
    </>
  );
}
