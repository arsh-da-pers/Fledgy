import type { Metadata } from "next";
import ToolLanding from "@/components/ToolLanding";
import PageFaq from "@/components/PageFaq";
import NextSteps from "@/components/NextSteps";

// Search landing page for the CV builder. Same pattern as /sop-checker: a
// page named for what people type into Google ("free CV maker for students",
// "CV for freshers"), sending them into the real tool at /cv-builder.

export const metadata: Metadata = {
  title: "Free CV Maker for Students & Freshers — Build Your First CV",
  description:
    "No experience? No problem. Answer guided questions about your studies, projects and part-time work, and Fledgy builds your first CV in the format your target country expects. Free CV blueprint for students and freshers.",
  alternates: { canonical: "/cv-maker-for-students" },
  openGraph: {
    title: "Free CV Maker for Students & Freshers · Fledgy",
    description:
      "Answer guided questions and get your first CV, formatted for the country you're applying in. Built for students and freshers with little or no work experience.",
    url: "/cv-maker-for-students",
  },
};

export default function CvMakerForStudents() {
  return (
    <main className="flex flex-1 flex-col items-center bg-page">
      <div className="w-full max-w-3xl px-5 py-10 sm:px-6 sm:py-12">
        <ToolLanding
          pill="FREE · CV MAKER FOR STUDENTS"
          h1="Free CV Maker for Students and Freshers"
          intro="Never written a CV, or think you have nothing to put on one? Fledgy asks you the right questions about your studies, projects, college roles and part-time work, then turns your answers into a CV in the format recruiters in your target country expect."
          primaryHref="/cv-builder"
          primaryCta="Build my first CV →"
          appName="Fledgy CV Maker for Students"
          appDescription="Free guided CV maker that builds a first CV for students and freshers, formatted for the country they are applying in."
          benefits={[
            {
              title: "Made for zero experience",
              body: "Guided questions pull out what you've actually done: coursework, projects, societies, volunteering, part-time jobs.",
            },
            {
              title: "Right for your country",
              body: "UK, US, India, Germany, UAE and more each want a different length, order and tone. Your CV follows the one you're applying in.",
            },
            {
              title: "Nothing invented",
              body: "Fledgy writes from your answers only. Where a number would make a line stronger, it marks the gap for you to fill.",
            },
          ]}
          steps={[
            {
              title: "Answer guided questions",
              body: "Tell Fledgy your target country and role, then walk through your education, projects, work and skills.",
            },
            {
              title: "Get your free blueprint",
              body: "See the structure your country expects, your opening profile, and two ways to make your CV stronger, free.",
            },
            {
              title: "Get the full CV",
              body: "Unlock the complete CV as a typeset PDF, with up to 3 rebuilds as you add more. Then score it with the CV checker.",
            },
          ]}
        />

        <NextSteps
          from="cv-maker-for-students"
          steps={["cv", "journey"]}
          heading="Also on Fledgy"
          className="mt-14"
        />

        <PageFaq
          title="CV maker for students: FAQ"
          intro={[
            "Most CV builders hand you a blank template and expect you to know what goes in it. That's the hard part when you're a student or a fresher. Fledgy's CV maker works the other way round: it interviews you about what you've done, then writes a first CV from your answers, in the format employers in your target country expect.",
          ]}
          faqs={[
            {
              q: "Is the CV maker free?",
              a: "The CV blueprint is always free: the length, section order and conventions for your target country, your opening profile, and two ways to strengthen your CV. The complete CV as a typeset PDF, with 3 rebuilds, is a small one-off payment.",
            },
            {
              q: "Can I make a CV with no work experience?",
              a: "Yes. That's who it's built for. Projects, coursework, college societies, volunteering, freelance work and part-time jobs all count, and the guided questions help you find them.",
            },
            {
              q: "What's the difference between a CV and a resume?",
              a: "In the UK, Europe, India and much of the world, 'CV' is the normal word for the document you send with a job application. In the US and Canada the same thing is called a resume. Fledgy formats yours for the country you choose.",
            },
            {
              q: "Do I need an account?",
              a: "No account and no password. You only give your email, so your free uses and your CV are linked to you.",
            },
            {
              q: "Can I check my CV once it's built?",
              a: "Yes. Send it straight to Fledgy's CV checker for a score out of 100 and the fixes that would matter most to a recruiter.",
            },
          ]}
        />
      </div>
    </main>
  );
}
