// Left-aligned editorial heading used by every section for consistent rhythm.
export default function SectionHeading({ id, title, intro, light = false, className = "" }) {
  return (
    <div className={`max-w-2xl ${className}`}>
      <h2 id={id} className={`text-title ${light ? "text-white" : ""}`}>
        {title}
      </h2>
      {intro ? (
        <p className={`mt-5 text-lead ${light ? "text-white/80" : "text-muted"}`}>{intro}</p>
      ) : null}
    </div>
  );
}
