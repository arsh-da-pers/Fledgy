// The guided interview behind the CV builder, shared by the page (which asks
// the questions) and the API route (which labels the answers for the model).
//
// THE POINT OF THIS FILE: someone who has never written a CV doesn't lack
// material, they lack the sense of what counts. Every question therefore
// carries a "what counts" hint naming the ordinary things people leave out —
// the college fest, the family shop, the tuition they gave — because the
// questions are the guidance, not just a form in front of the model.

export type Stage = "student" | "fresher" | "switcher" | "returner";

export type Question = {
  id: string;
  label: string;
  /** What counts here — the part a first-timer doesn't know. */
  hint: string;
  placeholder: string;
};

export const STAGES: Record<
  Stage,
  { title: string; blurb: string; questions: Question[] }
> = {
  student: {
    title: "I'm still studying",
    blurb: "School or college, applying for internships, part-time work or a course.",
    questions: [], // filled below — shares most of the fresher set
  },
  fresher: {
    title: "I've just graduated",
    blurb: "Finished studying, looking for a first full-time job.",
    questions: [],
  },
  switcher: {
    title: "I'm switching careers",
    blurb: "Working already, but aiming at a different field.",
    questions: [],
  },
  returner: {
    title: "I'm coming back after a break",
    blurb: "Returning to work after time away — family, health, study or anything else.",
    questions: [],
  },
};

const EDUCATION: Question = {
  id: "education",
  label: "Your education",
  hint: "Most recent first: the degree or class, where, and the years. Add your marks, CGPA or rank only if they help you. Thesis, final-year project or relevant subjects belong here too.",
  placeholder: "B.Com, Delhi University, 2021–2024, 8.1 CGPA. Class 12 (CBSE), 92%…",
};

const PROJECTS: Question = {
  id: "projects",
  label: "Projects you've worked on",
  hint: "Coursework counts. So does anything you built, researched, designed or ran on your own. For each one: what was it, what did YOU do, and what came of it?",
  placeholder: "Final-year project: built a stock tracker in Excel for a local shop, cut their stock-taking from a day to an hour…",
};

const WORK_EARLY: Question = {
  id: "work",
  label: "Any work, paid or not",
  hint: "Internships, part-time jobs, freelancing, tutoring, helping in a family business, volunteering — all of it counts. Recruiters care what you did, not whether you were paid.",
  placeholder: "Helped run my father's hardware shop every summer — handled billing and suppliers. Taught maths to two Class 10 students…",
};

const ACTIVITIES: Question = {
  id: "activities",
  label: "Roles and activities",
  hint: "Clubs, societies, college fests, sports teams, NSS or NCC, student council, organising anything. Being trusted to run something is evidence employers look for.",
  placeholder: "Sponsorship head for our college fest — brought in 6 sponsors. Captain of the cricket team…",
};

const ACHIEVEMENTS: Question = {
  id: "achievements",
  label: "Achievements",
  hint: "Awards, competitions, scholarships, a rank, something published, a hackathon placing. Small ones count — 'top 10 of 300' is a real line on a first CV.",
  placeholder: "Won 2nd place in an inter-college case competition (40 teams). Merit scholarship, 2022…",
};

const SKILLS: Question = {
  id: "skills",
  label: "Skills and tools",
  hint: "Software and tools you can actually use (Excel, Canva, Python, Tally…) and practical skills (sales, bookkeeping, design). Skip vague words like 'hard-working' — we'll show that through the rest.",
  placeholder: "Excel (pivot tables, VLOOKUP), Canva, basic Python, Tally ERP…",
};

const LANGUAGES: Question = {
  id: "languages",
  label: "Languages",
  hint: "Every language you speak, and how well — native, fluent, working, basic. In the Gulf and much of Europe a second language is a real selling point, so don't leave one out.",
  placeholder: "English (fluent), Hindi (native), Punjabi (native), Arabic (basic)…",
};

const COURSES: Question = {
  id: "courses",
  label: "Courses and certificates",
  hint: "Online courses, certifications, workshops — Coursera, Google, NPTEL, anything. Only ones you finished.",
  placeholder: "Google Data Analytics Certificate (Coursera, 2024)…",
};

const CURRENT_WORK: Question = {
  id: "experience",
  label: "Your work so far",
  hint: "Each role: the title, the employer, the years, and two or three things you did that you're proud of. Numbers help — how many, how much, how often.",
  placeholder: "Customer Service Executive, Emirates NBD, 2019–2024. Handled 60+ queries a day, trained 5 new joiners…",
};

const TRANSFER: Question = {
  id: "transfer",
  label: "What carries over to the new field",
  hint: "The skills from your current work that the new field also needs — dealing with clients, managing numbers, leading people, writing. This is how a switcher's CV earns its first interview.",
  placeholder: "I already build weekly reports in Excel for my manager — that's the core of a data analyst job…",
};

const TOWARD: Question = {
  id: "toward",
  label: "What you've done toward the new field",
  hint: "Courses, side projects, volunteering, anything you've built or practised in the new field. Even one real project changes how the CV reads.",
  placeholder: "Finished the Google Data Analytics course, built a dashboard of my city's rental prices…",
};

const BEFORE_BREAK: Question = {
  id: "experience",
  label: "Your work before the break",
  hint: "Each role: the title, the employer, the years, and the things you did that you're proud of. This is still your experience — it hasn't expired.",
  placeholder: "Senior Accountant, KPMG Mumbai, 2014–2019. Led the month-end close for 3 clients…",
};

const THE_BREAK: Question = {
  id: "break",
  label: "The break (optional)",
  hint: "How long, and in a word why if you're comfortable — family, health, relocation, study. One honest line beats a hidden gap. Leave it blank and we'll handle it neutrally.",
  placeholder: "2019–2024, raising my children and moving from India to Dubai…",
};

const CURRENT: Question = {
  id: "current",
  label: "What you've done to stay current",
  hint: "Courses, freelance or volunteer work, managing something at home or in the community, reading in your field. Anything that shows the skills are live.",
  placeholder: "Did the bookkeeping for my husband's business, refreshed my IFRS knowledge with an ACCA course…",
};

STAGES.student.questions = [EDUCATION, PROJECTS, ACTIVITIES, WORK_EARLY, ACHIEVEMENTS, SKILLS, LANGUAGES];
STAGES.fresher.questions = [EDUCATION, PROJECTS, WORK_EARLY, ACTIVITIES, ACHIEVEMENTS, SKILLS, LANGUAGES, COURSES];
STAGES.switcher.questions = [CURRENT_WORK, TRANSFER, TOWARD, EDUCATION, SKILLS, LANGUAGES, COURSES];
STAGES.returner.questions = [BEFORE_BREAK, THE_BREAK, CURRENT, EDUCATION, SKILLS, LANGUAGES, COURSES];

/** Every question id any stage can ask — the API accepts answers to these only. */
export const ALL_QUESTION_IDS = new Set(
  Object.values(STAGES).flatMap((s) => s.questions.map((q) => q.id))
);

export function isStage(s: unknown): s is Stage {
  return typeof s === "string" && s in STAGES;
}

/** sessionStorage key the builder writes and /cv reads once (then removes) to
 *  prefill the scorer with a freshly built CV. */
export const HANDOFF_KEY = "fledgy_cv_handoff";
