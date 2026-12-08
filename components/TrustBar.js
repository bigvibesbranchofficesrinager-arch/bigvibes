import { BedDouble, MapPinned, MessageSquareText, SlidersHorizontal } from "lucide-react";

const items = [
  { icon: SlidersHorizontal, label: "Customized Tour Packages" },
  { icon: BedDouble, label: "Hotel & Houseboat Options" },
  { icon: MapPinned, label: "Local Travel Assistance" },
  { icon: MessageSquareText, label: "Easy Booking Enquiry" },
];

export default function TrustBar() {
  return (
    <section aria-label="What we offer" className="border-b border-line bg-ivory">
      <ul className="container-x grid grid-cols-2 gap-x-4 gap-y-5 py-7 md:grid-cols-4 md:py-8">
        {items.map(({ icon: Icon, label }) => (
          <li key={label} className="flex items-center gap-3 text-[0.9375rem] text-navy">
            <Icon aria-hidden="true" className="size-5 shrink-0 text-gold-deep" strokeWidth={1.5} />
            <span className="leading-snug">{label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
