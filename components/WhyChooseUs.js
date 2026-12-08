import QuoteButton from "@/components/QuoteButton";

const reasons = [
  {
    title: "Customized Kashmir holidays",
    text: "Your itinerary is built around your dates, group and pace, not a fixed template.",
  },
  {
    title: "Hotel and houseboat options",
    text: "Choose from hotels, resorts and Dal Lake houseboats to suit your budget.",
  },
  {
    title: "Sightseeing arrangements",
    text: "Day plans for Srinagar, Gulmarg, Pahalgam, Sonamarg and beyond, arranged for you.",
  },
  {
    title: "Travel assistance",
    text: "Help with planning before you arrive and support while you travel in Kashmir.",
  },
  {
    title: "Direct enquiry support",
    text: "Talk to us directly by phone or WhatsApp, with no middlemen in between.",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="about" aria-labelledby="about-title" className="section-y bg-ivory">
      <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,26rem)_1fr] lg:gap-24">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 id="about-title" className="text-title">Why travel with Big Vibes</h2>
          <p className="mt-5 text-lead text-muted">
            Big Vibes Tour and Travels is based in Srinagar. We plan Kashmir holidays for families,
            couples and groups travelling from across India.
          </p>
          <QuoteButton cta="about_plan_trip" className="btn btn-navy mt-8">
            Plan my trip
          </QuoteButton>
        </div>

        <ul className="border-t border-line">
          {reasons.map((r) => (
            <li
              key={r.title}
              className="grid gap-2 border-b border-line py-7 md:grid-cols-[minmax(0,16rem)_1fr] md:gap-10"
            >
              <h3 className="text-[1.375rem] leading-snug">{r.title}</h3>
              <p className="text-muted md:pt-1">{r.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
