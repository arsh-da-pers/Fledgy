import type { Metadata } from "next";
import ToolLanding from "@/components/ToolLanding";
import PageFaq from "@/components/PageFaq";
import NextSteps from "@/components/NextSteps";

// Search landing page for the Journey. People search "free career test" and
// "what career suits me", not "career journey", so this page is named for
// those searches and sends them into /journey/start.

export const metadata: Metadata = {
  title: "Free Career Test: What Career Suits Me?",
  description:
    "Take a free 10-minute career test. Fledgy maps your Big Five personality, verbal, logical and numerical aptitude, and how you like to work, then shows careers that fit. For students, graduates and career switchers.",
  alternates: { canonical: "/career-test" },
  openGraph: {
    title: "Free Career Test: What Career Suits Me? · Fledgy",
    description:
      "A free 10-minute personality and aptitude test that shows your Career DNA and the directions worth exploring.",
    url: "/career-test",
  },
};

export default function CareerTest() {
  return (
    <main className="flex flex-1 flex-col items-center bg-page">
      <div className="w-full max-w-3xl px-5 py-10 sm:px-6 sm:py-12">
        <ToolLanding
          pill="FREE · CAREER TEST"
          h1="Free Career Test: What Career Suits You?"
          intro="A 10-minute personality and aptitude test that looks at who you are and how you think, not just what you like. You get your Career DNA, your career type, and the directions worth exploring, whether you're choosing a degree, your first job, or a change."
          primaryHref="/journey/start"
          primaryCta="Start the free career test →"
          appName="Fledgy Career Test"
          appDescription="Free career test combining a Big Five personality profile and an aptitude check to suggest careers that fit."
          benefits={[
            {
              title: "Personality and aptitude",
              body: "Your Big Five profile plus verbal, logical and numerical reasoning, so suggestions fit how you think as well as what you enjoy.",
            },
            {
              title: "For where you are now",
              body: "Student, applicant, graduate job seeker or career switcher: tell Fledgy your situation first and the results speak to it.",
            },
            {
              title: "Pick up where you left off",
              body: "Save up to three directions. No password: a one-time email link brings you back to them later.",
            },
          ]}
          steps={[
            {
              title: "Tell us where you are",
              body: "Choose the situation that fits you, from school student to career switcher.",
            },
            {
              title: "Take the 10-minute test",
              body: "Answer personality questions and a short aptitude check.",
            },
            {
              title: "See your Career DNA",
              body: "Get your career type, personality and aptitude profile, how you like to work, and a matched career, free. Save the directions you want to explore.",
            },
          ]}
        />

        <NextSteps
          from="career-test"
          steps={["cv-from-scratch", "cv"]}
          heading="Once you know your direction"
          className="mt-14"
        />

        <PageFaq
          title="Career test FAQ"
          intro={[
            "A good career test does more than list jobs that match your hobbies. Fledgy's free career test combines a Big Five personality profile with an aptitude check, then shows careers that suit both how you think and how you like to work, so you have a short list worth exploring instead of a random one.",
          ]}
          faqs={[
            {
              q: "Is the career test free?",
              a: "Yes, the test is free. Your career type, personality and aptitude profile, how you like to work, and one of your matched careers are free. The full ranked list of careers is part of the paid career report.",
            },
            {
              q: "How long does it take?",
              a: "About 10 minutes.",
            },
            {
              q: "Who is it for?",
              a: "School and university students choosing a path, applicants deciding on a course, graduates looking for their first job, and people thinking about a career change.",
            },
            {
              q: "Do I need an account?",
              a: "Not to take the test. If you want to save your results and directions, we email you a one-time link. Following it saves your Journey and signs you in, with no password.",
            },
            {
              q: "What is the Big Five?",
              a: "The Big Five is the most widely used model of personality in psychology research. It measures openness, conscientiousness, extraversion, agreeableness and emotional stability.",
            },
          ]}
        />
      </div>
    </main>
  );
}
