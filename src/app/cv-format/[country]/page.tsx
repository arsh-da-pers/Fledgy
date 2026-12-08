import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Mark from "@/components/Mark";
import PageFaq from "@/components/PageFaq";
import { cvFormats, getCvFormat } from "@/content/cvFormats";

// Country CV format guides. Content lives in src/content/cvFormats.ts.

export const dynamicParams = false;

export function generateStaticParams() {
  return cvFormats.map((c) => ({ country: c.slug }));
}

export function generateMetadata({ params }: { params: { country: string } }): Metadata {
  const c = getCvFormat(params.country);
  if (!c) return {};
  return {
    title: c.title,
    description: c.description,
    alternates: { canonical: `/cv-format/${c.slug}` },
    openGraph: { title: `${c.title} · Fledgy`, description: c.description, url: `/cv-format/${c.slug}` },
  };
}

function tagged(href: string, slug: string) {
  return `${href}?utm_source=cv-format-${slug}&utm_medium=guide_cta`;
}

export default function CvFormatPage({ params }: { params: { country: string } }) {
  const c = getCvFormat(params.country);
  if (!c) notFound();
  const others = cvFormats.filter((o) => o.slug !== c.slug);

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: c.h1,
    description: c.description,
    author: { "@type": "Organization", name: "Fledgy" },
    publisher: { "@type": "Organization", name: "Fledgy" },
    mainEntityOfPage: `https://fledgy.guide/cv-format/${c.slug}`,
  };

  const buttons = (
    <div className="mt-6 flex flex-wrap gap-3">
      <Link
        href={tagged("/cv-builder", c.slug)}
        className="rounded-lg bg-brand-orange px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-orange"
      >
        Build my CV for {c.short} →
      </Link>
      <Link
        href={tagged("/cv", c.slug)}
        className="rounded-lg border border-brand-teal px-5 py-3 text-sm font-semibold text-brand-teal hover:bg-brand-teal-tint"
      >
        Score my CV for {c.short}
      </Link>
    </div>
  );

  return (
    <main className="flex flex-1 flex-col items-center bg-page">
      <div className="w-full max-w-3xl px-5 py-10 sm:px-6 sm:py-12">
        <div className="flex items-start justify-between">
          <span className="inline-block rounded-full bg-brand-orange-tint px-2.5 py-1 text-xs font-bold tracking-widest text-brand-orange-dark">
            CV FORMAT · {c.short.toUpperCase()}
          </span>
          <Mark size={40} opacity={0.85} />
        </div>

        <h1 className="mt-3 text-3xl font-semibold leading-tight text-ink sm:text-4xl">{c.h1}</h1>
        <p className="mt-3 text-[17px] leading-relaxed text-ink-muted">{c.intro}</p>
        {buttons}

        <h2 className="mt-14 text-2xl font-semibold text-ink">At a glance</h2>
        <dl className="mt-4 divide-y divide-line overflow-hidden rounded-xl border border-line bg-white">
          {c.glance.map((g) => (
            <div key={g.label} className="grid gap-1 p-4 sm:grid-cols-[150px_1fr] sm:gap-4">
              <dt className="text-sm font-semibold text-ink">{g.label}</dt>
              <dd className="text-sm leading-relaxed text-ink-muted">{g.value}</dd>
            </div>
          ))}
        </dl>

        <h2 className="mt-12 text-2xl font-semibold text-ink">Section order</h2>
        <ol className="mt-4 space-y-3">
          {c.sections.map((s, i) => (
            <li key={s} className="flex gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-orange text-sm font-bold text-white">
                {i + 1}
              </span>
              <span className="pt-0.5 text-[15px] text-ink">{s}</span>
            </li>
          ))}
        </ol>

        <h2 className="mt-12 text-2xl font-semibold text-ink">What&apos;s different about {c.name}</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {c.different.map((d) => (
            <div key={d.title} className="rounded-xl border border-line bg-white p-4">
              <p className="text-sm font-semibold text-ink">{d.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-ink-muted">{d.body}</p>
            </div>
          ))}
        </div>

        <h2 className="mt-12 text-2xl font-semibold text-ink">Mistakes that get CVs skipped</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-ink-muted">
          {c.mistakes.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>

        <div className="mt-12 rounded-xl border border-line bg-white p-6">
          <p className="text-[15px] font-semibold text-ink">Get a CV written for {c.name}</p>
          <p className="mt-1 text-[15px] text-ink-muted">
            No CV yet? Answer guided questions and Fledgy builds one in {c.name}&apos;s format; the
            blueprint is free. Already have one? Get it scored out of 100 against what recruiters in{" "}
            {c.name} look for.
          </p>
          {buttons}
        </div>

        <PageFaq
          title={`${c.short} ${c.word === "Lebenslauf" ? "CV" : c.word} FAQ`}
          intro={[
            `Every country has its own idea of a good ${c.word === "Lebenslauf" ? "CV" : c.word}. What's normal at home, from a photo to a date of birth to a four-page list of duties, can work against you in ${c.name}. These are the conventions recruiters there expect.`,
          ]}
          faqs={c.faqs}
        />

        <section className="mt-12">
          <h2 className="text-lg font-semibold text-ink">CV formats for other countries</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {others.map((o) => (
              <Link
                key={o.slug}
                href={`/cv-format/${o.slug}`}
                className="rounded-full border border-line bg-white px-3 py-1.5 text-sm text-ink hover:border-brand-teal"
              >
                {o.short}
              </Link>
            ))}
            <Link
              href="/cv-format"
              className="rounded-full border border-line bg-white px-3 py-1.5 text-sm text-brand-teal hover:border-brand-teal"
            >
              All countries
            </Link>
          </div>
        </section>

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      </div>
    </main>
  );
}
