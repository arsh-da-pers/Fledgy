import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllPosts, getPostBySlug } from "@/lib/blog";
import PostBody from "@/components/PostBody";

// The box at the end of every post points to the tool that matches the post's
// topic. It used to say "Score my essay" on every post, career and CV posts
// included, which sent most blog readers to the essay checker and none to the
// CV builder or the Journey.
type CtaTopic = "essay" | "cv" | "cv-first" | "career";

const ESSAY_TAGS = [
  "sop", "statement of purpose", "personal statement", "essays", "scholarships",
  "university applications", "graduate applications", "recommendation letters",
  "admissions", "study abroad",
];
const CV_TAGS = [
  "cv", "resume", "cover letter", "ats", "linkedin", "job applications", "interviews",
];
const FIRST_CV_TAGS = ["students", "graduates"];

function ctaTopic(tags: string[]): CtaTopic {
  const t = tags.map((x) => x.toLowerCase());
  const has = (list: string[]) => t.some((x) => list.includes(x));
  if (has(ESSAY_TAGS)) return "essay";
  if (has(CV_TAGS)) return has(FIRST_CV_TAGS) ? "cv-first" : "cv";
  return "career";
}

type CtaLink = { href: string; label: string };
const CTAS: Record<CtaTopic, { title: string; body: string; primary: CtaLink; secondary: CtaLink }> = {
  essay: {
    title: "Ready to put this into practice?",
    body: "Get your essay, SOP or personal statement scored, with the fixes that matter most. Free to try.",
    primary: { href: "/essay", label: "Score my essay" },
    secondary: { href: "/cv-builder", label: "Build my CV" },
  },
  cv: {
    title: "Ready to put this into practice?",
    body: "Get your CV scored out of 100 against what recruiters in your target country look for. Free to try.",
    primary: { href: "/cv", label: "Score my CV" },
    secondary: { href: "/cv-builder", label: "Build a new CV" },
  },
  "cv-first": {
    title: "Ready to write your first CV?",
    body: "Answer guided questions about your studies, projects and part-time work, and Fledgy builds a CV for your target country. The blueprint is free.",
    primary: { href: "/cv-builder", label: "Build my first CV" },
    secondary: { href: "/cv", label: "Score my CV" },
  },
  career: {
    title: "Not sure which direction is right for you?",
    body: "A free 10-minute test maps your personality, aptitude and work style, then shows the careers worth exploring.",
    primary: { href: "/journey/start", label: "Find my direction" },
    secondary: { href: "/cv", label: "Score my CV" },
  },
};

// Tagged so Vercel Analytics → UTM Parameters shows which post sent the click.
function ctaHref(href: string, slug: string) {
  return `${href}?utm_source=blog&utm_medium=post_cta&utm_campaign=${encodeURIComponent(slug)}`;
}

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const post = getPostBySlug(params.slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.date,
    },
  };
}

export default function BlogPost({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    author: { "@type": "Organization", name: "Fledgy" },
    publisher: { "@type": "Organization", name: "Fledgy" },
    mainEntityOfPage: `https://fledgy.guide/blog/${post.slug}`,
  };

  const faqLd =
    post.faq && post.faq.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: post.faq.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        }
      : null;

  const cta = CTAS[ctaTopic(post.tags)];

  const formattedDate = new Date(post.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <main className="flex flex-1 flex-col items-center bg-page">
      <article className="w-full max-w-2xl px-5 py-10 sm:px-6 sm:py-14">
        <Link
          href="/blog"
          className="text-sm font-medium text-brand-orange hover:text-brand-orange"
        >
          ← All articles
        </Link>
        <h1 className="mt-4 text-[26px] font-semibold leading-tight text-ink sm:text-3xl">
          {post.title}
        </h1>
        <p className="mt-3 text-sm text-ink-faint">{formattedDate}</p>

        <PostBody body={post.body} />

        {post.faq && post.faq.length > 0 && (
          <section className="mt-12">
            <h2 className="text-xl font-semibold leading-snug text-ink sm:text-2xl">
              Frequently asked questions
            </h2>
            <div className="mt-6 space-y-6">
              {post.faq.map((item) => (
                <div key={item.q}>
                  <h3 className="text-lg font-semibold text-ink sm:text-xl">
                    {item.q}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-ink-muted">
                    {item.a}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        <div className="mt-12 rounded-xl border border-line bg-white p-6">
          <p className="text-[15px] font-semibold text-ink">{cta.title}</p>
          <p className="mt-1 text-[15px] text-ink-muted">{cta.body}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href={ctaHref(cta.primary.href, post.slug)}
              className="rounded-lg bg-brand-orange px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-orange"
            >
              {cta.primary.label}
            </Link>
            <Link
              href={ctaHref(cta.secondary.href, post.slug)}
              className="rounded-lg border border-brand-teal px-4 py-2.5 text-sm font-semibold text-brand-teal hover:bg-brand-teal-tint"
            >
              {cta.secondary.label}
            </Link>
          </div>
        </div>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
        />
        {faqLd && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
          />
        )}
      </article>
    </main>
  );
}
