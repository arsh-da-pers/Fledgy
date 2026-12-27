import type { Metadata } from "next";
import Link from "next/link";
import Mark from "@/components/Mark";

// Landing page for paid social (Meta ads). Nearly all of this traffic opens in
// the Facebook in-app browser on a phone and gave the homepage ~15 seconds, so
// this page is one screen: a headline and three big choices, each going
// straight into a tool. Not for search: noindex, and left out of the sitemap.
// Any utm_* tags on the ad URL are passed through to the chosen tool so
// Clarity can still tell ad visitors apart.

export const metadata: Metadata = {
  title: "Get your application checked free",
  description:
    "Score your essay or CV, or find a career that fits. Free to start, results in minutes.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/start" },
};

type Choice = {
  href: string;
  emoji: string;
  title: string;
  body: string;
  tool: string;
};

const CHOICES: Choice[] = [
  {
    href: "/essay",
    emoji: "✍️",
    title: "Check my essay or SOP",
    body: "Personal statement, SOP or scholarship essay. Get a score and what to fix.",
    tool: "essay",
  },
  {
    href: "/cv",
    emoji: "📄",
    title: "Score my CV",
    body: "Upload your CV and see what recruiters and ATS will notice first.",
    tool: "cv",
  },
  {
    href: "/journey/start",
    emoji: "🧭",
    title: "Find a career that fits me",
    body: "A 10-minute personality and aptitude test with careers matched to you.",
    tool: "journey",
  },
];

function withTags(
  href: string,
  tool: string,
  params: Record<string, string | string[] | undefined>
) {
  const q = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (k.startsWith("utm_") && typeof v === "string") q.set(k, v.slice(0, 100));
  }
  if (!q.has("utm_source")) q.set("utm_source", "start");
  q.set("utm_content", `start-${tool}`);
  return `${href}?${q.toString()}`;
}

export default function Start({
  searchParams,
}: {
  searchParams: Record<string, string | string[] | undefined>;
}) {
  return (
    <main className="flex flex-1 flex-col items-center bg-page">
      <div className="w-full max-w-md px-5 py-8 sm:py-12">
        <div className="flex items-center justify-between">
          <span className="inline-block rounded-full bg-brand-orange-tint px-2.5 py-1 text-xs font-bold tracking-widest text-brand-orange-dark">
            FREE TO START
          </span>
          <Mark size={36} opacity={0.85} />
        </div>

        <h1 className="mt-4 text-[28px] font-semibold leading-tight text-ink">
          What do you need help with?
        </h1>
        <p className="mt-2 text-[16px] leading-relaxed text-ink-muted">
          Pick one. Results in minutes, no account needed.
        </p>

        <ul className="mt-6 space-y-3">
          {CHOICES.map((c) => (
            <li key={c.tool}>
              <Link
                href={withTags(c.href, c.tool, searchParams)}
                className="flex items-center gap-4 rounded-2xl border border-black/10 bg-white p-4 shadow-sm transition active:scale-[0.99] hover:border-brand-orange"
              >
                <span aria-hidden className="text-3xl leading-none">
                  {c.emoji}
                </span>
                <span className="flex-1">
                  <span className="block text-[17px] font-semibold text-ink">
                    {c.title}
                  </span>
                  <span className="mt-0.5 block text-sm leading-snug text-ink-muted">
                    {c.body}
                  </span>
                </span>
                <span aria-hidden className="text-xl text-brand-orange">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <p className="mt-6 text-center text-xs leading-relaxed text-ink-muted">
          Your first score on each tool is free. Paid extras are optional.
        </p>
      </div>
    </main>
  );
}
