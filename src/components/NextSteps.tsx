import Link from "next/link";

// "What next" links between tools. Most visitors arrive on /essay or
// /sop-checker from Google and leave without ever seeing the CV builder or
// the Journey, so this sits where they already are.
//
// Links carry utm_source / utm_medium so the Vercel Analytics "UTM Parameters"
// panel shows which page sent the click. Custom events aren't on the Hobby
// plan, so this is how the hand-off gets measured.

type Step = "cv-builder" | "cv-from-scratch" | "journey" | "cv";

const STEPS: Record<Step, { href: string; title: string; body: string; cta: string }> = {
  "cv-builder": {
    href: "/cv-builder",
    title: "Your application needs a CV too",
    body: "No CV yet, or only an old one? Answer a few guided questions and Fledgy builds one in the format your target country expects. The blueprint is free.",
    cta: "Build my CV",
  },
  "cv-from-scratch": {
    href: "/cv-builder",
    title: "No CV yet? Build your first one",
    body: "Never written a CV? Answer guided questions about your studies, projects and part-time work, and Fledgy turns them into a CV for your target country. The blueprint is free.",
    cta: "Build my first CV",
  },
  journey: {
    href: "/journey/start",
    title: "Not sure which direction is right for you?",
    body: "A free 10-minute quiz maps your personality, aptitude and work style, then shows the directions worth exploring. Save up to three and come back to them.",
    cta: "Find my direction",
  },
  cv: {
    href: "/cv",
    title: "Already have a CV?",
    body: "Get it scored out of 100 against what recruiters in your target country look for, with the fixes that matter most.",
    cta: "Score my CV",
  },
};

export default function NextSteps({
  from,
  steps,
  heading = "What's next",
  className = "",
}: {
  /** Page sending the visitor, recorded as utm_source. */
  from: string;
  steps: Step[];
  heading?: string;
  className?: string;
}) {
  return (
    <section className={className} aria-label={heading}>
      <h2 className="text-lg font-semibold text-ink">{heading}</h2>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {steps.map((key) => {
          const s = STEPS[key];
          const href = `${s.href}?utm_source=${encodeURIComponent(from)}&utm_medium=next_step`;
          return (
            <Link
              key={key}
              href={href}
              className="group rounded-xl border border-line bg-white p-4 transition hover:border-brand-teal"
            >
              <p className="text-sm font-semibold text-ink">{s.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-ink-muted">{s.body}</p>
              <p className="mt-3 text-sm font-semibold text-brand-teal group-hover:underline">
                {s.cta} →
              </p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
