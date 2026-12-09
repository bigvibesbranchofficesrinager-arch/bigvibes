import { socialLinks } from "@/lib/site";

const paths = {
  Facebook:
    "M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3z",
  Instagram:
    "M12 7.4a4.6 4.6 0 1 0 0 9.2 4.6 4.6 0 0 0 0-9.2zm0 7.6a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm4.8-8.9a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2zM21 7.3c-.1-1.4-.4-2.7-1.5-3.8S17.1 2.1 15.7 2c-1.5-.1-5.9-.1-7.4 0-1.4.1-2.7.4-3.8 1.5S3.1 5.9 3 7.3c-.1 1.5-.1 5.9 0 7.4.1 1.4.4 2.7 1.5 3.8s2.4 1.4 3.8 1.5c1.5.1 5.9.1 7.4 0 1.4-.1 2.7-.4 3.8-1.5s1.4-2.4 1.5-3.8c.1-1.5.1-5.9 0-7.4zm-2 9a3 3 0 0 1-1.7 1.7c-1.2.5-3.9.4-5.3.4s-4.1.1-5.3-.4A3 3 0 0 1 5 16.3c-.5-1.2-.4-3.9-.4-5.3s-.1-4.1.4-5.3A3 3 0 0 1 6.7 4c1.2-.5 3.9-.4 5.3-.4s4.1-.1 5.3.4A3 3 0 0 1 19 5.7c.5 1.2.4 3.9.4 5.3s.1 4.1-.4 5.3z",
  YouTube:
    "M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3L10 15z",
};

export default function SocialIcons({ className = "" }) {
  return (
    <ul className={`flex gap-3 ${className}`}>
      {socialLinks.map((s) => (
        <li key={s.name}>
          <a
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${s.name}: Big Vibes Tour and Travels`}
            data-cta={`social_${s.name.toLowerCase()}`}
            className="inline-flex size-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-gold hover:text-navy-deep"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 fill-current">
              <path d={paths[s.name]} />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
