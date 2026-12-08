import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import QuoteModal from "@/components/QuoteModal";

export default function LegalPage({ title, updated, children }) {
  return (
    <>
      <Header solid />
      <main className="bg-ivory pt-12 pb-20 md:pt-20 md:pb-28">
        <article className="container-x max-w-3xl">
          <h1 className="text-title">{title}</h1>
          {updated ? <p className="mt-3 text-sm text-muted">Last updated: {updated}</p> : null}
          <div className="mt-10 space-y-5 text-ink [&_a]:text-navy [&_a]:underline [&_h2]:mt-10 [&_h2]:text-2xl [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
            {children}
          </div>
        </article>
      </main>
      <Footer linkBase="/" />
      <FloatingActions enquireHref="/#enquiry" />
      <QuoteModal />
    </>
  );
}
