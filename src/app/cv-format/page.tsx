import type { Metadata } from "next";
import Link from "next/link";
import Mark from "@/components/Mark";
import { cvFormats } from "@/content/cvFormats";

export const metadata: Metadata = {
  title: "CV Format by Country: UAE, UK, Germany, Canada, Australia",
  description:
    "How CVs differ by country: length, photo, personal details, visa status and section order for the UAE, UK, Germany, Canada and Australia. Then build or score your CV for the country you're applying in.",
  alternates: { canonical: "/cv-format" },
  openGraph: {
    title: "CV Format by Country · Fledgy",
    description: "What recruiters expect on a CV in the UAE, UK, Germany, Canada and Australia.",
    url: "/cv-format",
  },
};

export default function CvFormatIndex() {
  return (
    <main className="flex flex-1 flex-col items-center bg-page">
      <div className="w-full max-w-3xl px-5 py-10 sm:px-6 sm:py-12">
        <div className="flex items-start justify-between">
          <span className="inline-block rounded-full bg-brand-orange-tint px-2.5 py-1 text-xs font-bold tracking-widest text-brand-orange-dark">
            CV FORMAT BY COUNTRY
          </span>
          <Mark size={40} opacity={0.85} />
        </div>
        <h1 className="mt-3 text-3xl font-semibold leading-tight text-ink sm:text-4xl">
          CV format by country
        </h1>
        <p className="mt-3 text-[17px] leading-relaxed text-ink-muted">
          A photo that&apos;s expected in Dubai can count against you in London. A two-page CV that&apos;s
          right for Sydney is too long for Toronto. Pick the country you&apos;re applying in to see what
          recruiters there expect.
        </p>

        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          {cvFormats.map((c) => (
            <Link
              key={c.slug}
              href={`/cv-format/${c.slug}`}
              className="group rounded-xl border border-line bg-white p-4 transition hover:border-brand-teal"
            >
              <p className="text-sm font-semibold text-ink">{c.short} {c.word === "Lebenslauf" ? "CV (Lebenslauf)" : c.word}</p>
              <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                {c.glance[0].value} Photo: {c.glance[1].value.split(".")[0].toLowerCase()}.
              </p>
              <p className="mt-3 text-sm font-semibold text-brand-teal group-hover:underline">
                Read the {c.short} guide →
              </p>
            </Link>
          ))}
        </div>

        <div className="mt-12 rounded-xl border border-line bg-white p-6">
          <p className="text-[15px] font-semibold text-ink">Applying somewhere else?</p>
          <p className="mt-1 text-[15px] text-ink-muted">
            Fledgy&apos;s CV builder and checker work for any country: tell them where you&apos;re applying
            and they follow that country&apos;s conventions.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href="/cv-builder?utm_source=cv-format&utm_medium=guide_cta"
              className="rounded-lg bg-brand-orange px-5 py-3 text-sm font-semibold text-white hover:bg-brand-orange"
            >
              Build my CV →
            </Link>
            <Link
              href="/cv?utm_source=cv-format&utm_medium=guide_cta"
              className="rounded-lg border border-brand-teal px-5 py-3 text-sm font-semibold text-brand-teal hover:bg-brand-teal-tint"
            >
              Score my CV
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
