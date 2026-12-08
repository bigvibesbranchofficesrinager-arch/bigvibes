// Simplified, header-sized version of the Big Vibes logo: orange "BV" ring
// with the wordmark in the logo's blue and orange.
// To use the original artwork instead, save it as /public/images/logo.png
// and render it here with next/image.
const BLUE = "#1B3A8C";
const ORANGE = "#F29A1F";

export default function Logo({ light = false, className = "" }) {
  const blue = light ? "#FFFFFF" : BLUE;
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 48 48" aria-hidden="true" className="size-10 shrink-0 md:size-11">
        {/* open swoosh ring */}
        <path
          d="M40.5 15.5A19 19 0 1 0 43 24"
          fill="none"
          stroke={ORANGE}
          strokeWidth="3.4"
          strokeLinecap="round"
        />
        <path d="M37 9.5 44.5 13l-6.2 5.3Z" fill={ORANGE} />
        <text
          x="23.5"
          y="30.5"
          textAnchor="middle"
          fill={blue}
          style={{ font: "italic 700 17px Georgia, \"Times New Roman\", serif" }}
        >
          BV
        </text>
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className="text-[1.0625rem] font-extrabold tracking-[0.02em] md:text-[1.1875rem]"
          style={{ color: blue }}
        >
          BIG VIBES
        </span>{" "}
        <span className="mt-1 text-[0.75rem] font-semibold" style={{ color: ORANGE }}>
          Tour &amp; Travel
        </span>
      </span>
    </span>
  );
}
