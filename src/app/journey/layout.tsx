import type { Metadata } from "next";

// Everything under /journey is personal (results, sign-in) or duplicates
// /careers (the quiz), so it stays out of search by default. /journey/start
// is the one public landing page and opts back in on its own.
export const metadata: Metadata = {
  robots: { index: false, follow: true },
};

export default function JourneyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
