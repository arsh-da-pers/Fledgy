import type { Metadata } from "next";
import Link from "next/link";
import Mark from "@/components/Mark";
import PageFaq from "@/components/PageFaq";
import { JOURNEY_TYPES } from "@/lib/journeyShared";

// The Journey's public front door, and its one indexable page. Server-rendered
// on purpose: the five situations are plain links, so the copy and the routes
// are crawlable with no JavaScript.
export const metadata: Metadata = {
  title: "Not Sure What Career Suits You? Start Your Career Journey",
  description:
    "Student, career explorer, university applicant, job seeker or career switcher: tell Fledgy where you are, take a free personality and aptitude quiz, and get your Career DNA and directions worth exploring.",
  alternates: { canonical: "/journey/start" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Start your career Journey · Fledgy",
    description:
      "Tell Fledgy where you are, take a free 10-minute quiz, and get your Career DNA and the directions worth exploring.",
    url: "/journey/start",
  },
};

export default function JourneyStart() {
  return (
    <main className="flex flex-1 flex-col items-center bg-page">
      <div className="w-full max-w-3xl px-5 py-10 sm:px-6 sm:py-12">
        <div className="flex items-start justify-between">
          <span className="inline-block rounded-full bg-cream px-2.5 py-1 text-xs font-bold tracking-widest text-brand-teal">
            YOUR JOURNEY · STEP 1 OF 3 · ABOUT 10 MINUTES
          </span>
          <Mark size={40} opacity={0.85} />
        </div>

        <h1 className="mt-3 text-3xl font-semibold text-ink sm:text-4xl">
          Not sure where you&apos;re going? Start here.
        </h1>
        <p className="mt-3 max-w-2xl text-ink-muted">
          Where you are right now shapes everything after it: the questions
          you&apos;re asked, the careers you&apos;re shown, and what your plan
          aims at. Pick the one that fits best. You can change it later.
        </p>

        <h2 className="mt-8 text-lg font-semibold text-ink">Where are you right now?</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {JOURNEY_TYPES.map((t) => (
            <Link
              key={t.id}
              href={`/journey/quiz?type=${t.id}`}
              className="card-lift group flex flex-col gap-1.5 rounded-2xl border border-line bg-white p-5 shadow-sm hover:border-brand-teal"
            >
              <span className="text-base font-semibold text-ink">{t.label}</span>
              <span className="text-sm italic text-ink-muted">&ldquo;{t.quote}&rdquo;</span>
              <span className="mt-1 text-sm text-ink-muted">{t.blurb}</span>
              <span className="mt-2 text-sm font-semibold text-brand-teal group-hover:underline">
                This is me →
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-6 rounded-xl border border-line bg-cream px-5 py-4 text-sm text-ink-muted">
          <p>
            <b className="text-ink">What happens next:</b> the same personality
            and aptitude quiz as{" "}
            <Link href="/careers" className="font-semibold text-brand-teal hover:underline">
              our career quiz
            </Link>
            , 20 + 12 questions. Then your Career DNA, and you save 1 to 3
            directions worth exploring. No password, ever.
          </p>
          <p className="mt-2">
            Been here before?{" "}
            <Link href="/journey" className="font-semibold text-brand-teal hover:underline">
              Sign in to pick up where you left off
            </Link>
            .
          </p>
        </div>

        <p className="mt-6 text-sm text-ink-faint">
          Already know what you need?{" "}
          <Link href="/cv" className="text-brand-teal hover:underline">Score my CV</Link>
          {" · "}
          <Link href="/essay" className="text-brand-teal hover:underline">Score my essay or SOP</Link>
          {" · "}
          <Link href="/careers" className="text-brand-teal hover:underline">Career quiz</Link>
          . No account needed for any of them.
        </p>

        <PageFaq
          title="About the Fledgy Journey"
          intro={[
            "Most career tests hand you a list and leave. The Fledgy Journey starts from where you actually are, whether you're a student choosing what to study, applying to university abroad, looking for your next job, or ready to change careers, and keeps what it learns so you don't start from zero next time.",
            "You get your Career DNA: a career type, your Big Five personality profile, your aptitude across verbal, logical and numerical reasoning, and how you like to work. Then you save up to three directions worth exploring, and Fledgy remembers them.",
          ]}
          faqs={[
            {
              q: "Is the Fledgy Journey free?",
              a: "Yes, starting is free. Your career type, personality and aptitude profile, how you like to work, and one of your matched careers are free. The full ranked list of careers is part of the paid career report.",
            },
            {
              q: "Do I need an account?",
              a: "Not to take the quiz. When you save your directions we email you a one-time link. Following it saves your Journey and signs you in, with no password. Next time, ask for a new link and you're back where you left off.",
            },
            {
              q: "How is this different from the career quiz?",
              a: "It's the same quiz. The Journey adds your situation up front, keeps your results, and lets you save directions so you can come back to them.",
            },
            {
              q: "Why only three directions?",
              a: "On purpose. People who save eight directions haven't chosen, they've put off choosing. A plan needs one target to aim at, and three is enough to compare.",
            },
          ]}
        />
      </div>
    </main>
  );
}
