import LegalPage from "@/components/LegalPage";
import { photoCredits } from "@/data/photoCredits";

export const metadata = {
  title: "Photo Credits",
  description: "Credits for the Kashmir photographs used on this website.",
  alternates: { canonical: "/photo-credits" },
  robots: { index: false, follow: true },
};

const licenseUrls = {
  "CC BY-SA 2.0": "https://creativecommons.org/licenses/by-sa/2.0/",
  "CC BY-SA 3.0": "https://creativecommons.org/licenses/by-sa/3.0/",
  "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/",
  "CC BY 4.0": "https://creativecommons.org/licenses/by/4.0/",
  CC0: "https://creativecommons.org/publicdomain/zero/1.0/",
};

export default function PhotoCreditsPage() {
  return (
    <LegalPage title="Photo credits">
      <p>
        Package and hotel photographs on this website are from Wikimedia Commons and were resized and cropped for
        the web. Each is used under the licence shown.
      </p>
      <ul className="!list-none !pl-0">
        {photoCredits.map((c) => (
          <li key={c.file} className="border-b border-line pb-3 text-[0.9375rem]">
            <span className="font-medium text-navy">{c.use}:</span>{" "}
            <a href={c.url} target="_blank" rel="noopener noreferrer">{c.file}</a> by {c.author},{" "}
            {licenseUrls[c.license] ? (
              <a href={licenseUrls[c.license]} target="_blank" rel="noopener noreferrer">{c.license}</a>
            ) : (
              c.license
            )}
          </li>
        ))}
      </ul>
    </LegalPage>
  );
}
