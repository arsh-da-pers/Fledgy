// Country CV format guides, served at /cv-format/<slug>.
//
// People search "CV format for UAE", "German CV format", "Canadian resume
// format". Big CV sites cover these thinly, and writing a CV for the country
// you're applying in is what Fledgy's CV builder and checker actually do, so
// each guide sends readers on to /cv-builder and /cv.
//
// The tools take the country as free text and the model applies its
// conventions; nothing here feeds the tools. Keep these facts conservative and
// check them before changing: they are read as advice.

export type CvFormat = {
  slug: string;
  /** Short country name used in sentences, e.g. "the UAE", "Germany". */
  name: string;
  /** Name used in headings and buttons, e.g. "UAE", "Germany". */
  short: string;
  /** What the document is called there. */
  word: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  glance: { label: string; value: string }[];
  sections: string[];
  different: { title: string; body: string }[];
  mistakes: string[];
  faqs: { q: string; a: string }[];
};

export const cvFormats: CvFormat[] = [
  {
    slug: "uae",
    name: "the UAE",
    short: "UAE",
    word: "CV",
    title: "UAE CV Format: What Recruiters in Dubai and Abu Dhabi Expect",
    description:
      "How to format a CV for jobs in the UAE: length, photo, personal details, visa status, section order and the mistakes that get Dubai CVs skipped. With a free CV builder for the UAE.",
    h1: "UAE CV format: what recruiters in Dubai and Abu Dhabi expect",
    intro:
      "A CV for the UAE carries details that would be left off in the UK or Canada: your nationality, your visa status and when you can start. Recruiters in Dubai and Abu Dhabi screen on these first, so a CV that hides them often isn't read past the top.",
    glance: [
      { label: "Length", value: "2 pages is normal. 1 page is fine for students and freshers; senior roles can run to 3." },
      { label: "Photo", value: "Common and widely expected. Use a professional headshot, not a casual picture." },
      { label: "Personal details", value: "Nationality, visa status, current location and notice period are standard. Date of birth is often included but optional." },
      { label: "Languages", value: "List them with a level. Arabic is a plus for many roles; say so if you have it." },
      { label: "Dates", value: "Month and year (e.g. Mar 2024 – Present), most recent first." },
    ],
    sections: [
      "Name, contact details and photo",
      "Personal details: nationality, visa status, location, notice period",
      "Professional profile (3–4 lines)",
      "Work experience, most recent first",
      "Education",
      "Skills",
      "Languages",
      "Certifications",
    ],
    different: [
      {
        title: "Visa status goes near the top",
        body: "Write it plainly: \"UAE residence visa (transferable)\", \"Visit visa, available immediately\" or \"Based in India, relocating\". Employers sponsor visas, so this decides whether you're a quick hire or a costly one.",
      },
      {
        title: "Notice period and availability",
        body: "Hiring in the Gulf moves fast. \"Available immediately\" or \"30 days' notice\" answers the question a recruiter will otherwise have to call to ask.",
      },
      {
        title: "Nationality is expected, not a red flag",
        body: "Unlike the UK, Canada or Australia, UAE recruiters expect nationality on the CV. Leaving it off looks like you're hiding something.",
      },
      {
        title: "Gulf or regional experience counts",
        body: "If you've worked with Gulf clients, in the GCC, or with multinational teams, make it visible in your profile and the first bullets.",
      },
    ],
    mistakes: [
      "Leaving out visa status and location, so the recruiter can't tell if you're in the country",
      "A four-page CV listing every duty from every job",
      "A casual or cropped selfie as the photo",
      "Putting salary expectations on the CV (save them for the conversation)",
      "A generic objective (\"Seeking a challenging role…\") instead of a profile about what you've done",
    ],
    faqs: [
      { q: "Should I put a photo on my CV for Dubai?", a: "Usually yes. A professional headshot is common on UAE CVs and many recruiters expect one. Keep it simple: plain background, business clothing, face clearly visible." },
      { q: "How long should a CV be for the UAE?", a: "Two pages for most people. Students and freshers can use one page; senior professionals sometimes use three. Cut anything that doesn't help the job you're applying for." },
      { q: "Do I need to mention my visa status?", a: "Yes. It's one of the first things UAE recruiters look for. State your current visa, whether it's transferable, where you're based now and your notice period." },
      { q: "Should I include my date of birth?", a: "It's common in the UAE but optional. Nationality, visa status and location matter more." },
    ],
  },
  {
    slug: "uk",
    name: "the UK",
    short: "UK",
    word: "CV",
    title: "UK CV Format: How to Write a CV for UK Jobs (International Applicants)",
    description:
      "How to format a CV for UK jobs: two pages, no photo, no date of birth, a short personal profile and your right to work. A guide for international students and applicants, with a free UK CV builder.",
    h1: "UK CV format: how to write a CV for UK jobs",
    intro:
      "UK CVs are short, plain and focused on evidence. They leave out the personal details many other countries expect, and recruiters spend seconds on the first read. If you're applying from abroad or on a student or graduate visa, a few changes make your CV read like a UK one.",
    glance: [
      { label: "Length", value: "2 pages. 1 page is fine for students and recent graduates." },
      { label: "Photo", value: "No. Photos are not expected and can count against you." },
      { label: "Personal details", value: "Name, phone, email, town or city, LinkedIn. No date of birth, marital status, nationality or full address." },
      { label: "Right to work", value: "If you need or hold a visa, add one line, e.g. \"Graduate visa: eligible to work in the UK until 2028\"." },
      { label: "Spelling and dates", value: "British English (organised, programme). Month and year for dates." },
    ],
    sections: [
      "Name and contact details",
      "Personal profile (3–4 lines)",
      "Work experience, most recent first",
      "Education (include your degree classification, e.g. 2:1, or its equivalent)",
      "Skills",
      "Interests (optional, only if they add something)",
    ],
    different: [
      {
        title: "No photo, age or marital status",
        body: "UK employers avoid anything that could suggest discrimination. Remove the photo, date of birth, marital status, religion and nationality.",
      },
      {
        title: "Evidence over adjectives",
        body: "\"Hard-working team player\" carries no weight. Each bullet should show what you did and what changed: numbers, results, scale.",
      },
      {
        title: "Translate your grades",
        body: "Recruiters may not know your country's grading. Add the UK equivalent where you can (e.g. \"CGPA 8.4/10, equivalent to a UK 2:1\").",
      },
      {
        title: "A cover letter usually goes with it",
        body: "Most UK applications expect a short cover letter or a supporting statement. The CV doesn't need to explain your motivation; the letter does.",
      },
    ],
    mistakes: [
      "Including a photo, date of birth or passport number",
      "Three or more pages for a graduate role",
      "American spelling and a \"résumé\" heading",
      "Writing \"References available on request\" (it's assumed)",
      "Not saying whether you have the right to work in the UK",
    ],
    faqs: [
      { q: "Should I put a photo on a UK CV?", a: "No. UK CVs don't include photos, and some employers remove CVs with photos to avoid bias claims." },
      { q: "How long should a UK CV be?", a: "Two pages for most people, one page for students and recent graduates." },
      { q: "Do I need to mention my visa on a UK CV?", a: "If you're an international applicant, yes: one line stating your visa type and how long you can work saves the recruiter from guessing." },
      { q: "Is a CV the same as a résumé in the UK?", a: "In the UK it's called a CV. The format is close to a US résumé but usually two pages rather than one." },
    ],
  },
  {
    slug: "germany",
    name: "Germany",
    short: "Germany",
    word: "Lebenslauf",
    title: "German CV Format (Lebenslauf): How to Write a CV for Germany",
    description:
      "How to write a German CV (Lebenslauf): tabular layout, photo, personal details, explaining gaps, language levels and what goes in the Bewerbung. With a free CV builder for Germany.",
    h1: "German CV format: how to write a Lebenslauf",
    intro:
      "A German CV, the Lebenslauf, is a tidy, tabular record: dates down the left, what you did on the right, with no gaps left unexplained. It's one part of a fuller application (the Bewerbung) that usually includes a cover letter and copies of your certificates.",
    glance: [
      { label: "Length", value: "1–2 pages." },
      { label: "Photo", value: "Traditionally included and still common, but not legally required. A professional photo helps if you use one." },
      { label: "Personal details", value: "Date of birth and nationality are often included; both are optional. Marital status is increasingly left off." },
      { label: "Layout", value: "Tabular: dates (MM/YYYY) in a column on the left, details on the right, most recent first." },
      { label: "Language", value: "Write in German if the job ad is in German; English is fine for English-language ads." },
    ],
    sections: [
      "Persönliche Daten (name, contact details, optional photo and date of birth)",
      "Berufserfahrung (work experience)",
      "Ausbildung (education)",
      "Kenntnisse (skills, including software)",
      "Sprachkenntnisse (languages, with CEFR levels)",
      "Interessen (optional)",
      "Place, date and signature (common in German-language applications)",
    ],
    different: [
      {
        title: "Gaps need an explanation",
        body: "German recruiters read the timeline closely. A gap of a few months should carry a line: job search, travel, caring for family, a course.",
      },
      {
        title: "Language levels on the CEFR scale",
        body: "Write \"German – B2\" or \"English – C1\", not \"fluent\" or \"good\". If your German is below B1, say so honestly and mention any course you're taking.",
      },
      {
        title: "Certificates back up the CV",
        body: "Degree certificates and employer references (Arbeitszeugnisse) are often attached to the application, so the CV can stay factual and brief.",
      },
      {
        title: "Recognition of your degree",
        body: "If your degree is from outside the EU, mention its German equivalent or recognition status (e.g. via anabin) if you have it.",
      },
    ],
    mistakes: [
      "Unexplained gaps in the timeline",
      "\"Fluent German\" with no CEFR level",
      "A creative, design-heavy layout for a conservative industry",
      "Sending an English CV for a job advertised in German",
      "A generic Europass CV that isn't tailored to the role",
    ],
    faqs: [
      { q: "Do German CVs need a photo?", a: "Not legally. Photos are still common in Germany, and a professional one is a safe choice, but you can leave it off." },
      { q: "How long is a German CV?", a: "One to two pages. Experienced candidates rarely go beyond two." },
      { q: "Should I sign my German CV?", a: "It's a common convention in German-language applications to end with place, date and signature. It's optional in English-language applications." },
      { q: "Can I use the Europass CV for Germany?", a: "You can, but it often reads as generic. A clean tabular Lebenslauf tailored to the job usually makes a better impression." },
    ],
  },
  {
    slug: "canada",
    name: "Canada",
    short: "Canada",
    word: "résumé",
    title: "Canadian Resume Format: How to Write a Resume for Canada",
    description:
      "How to format a resume for jobs in Canada: 1–2 pages, no photo or personal details, achievement-led bullets, work authorization and Canadian spelling. With a free CV builder for Canada.",
    h1: "Canadian resume format: how to write a resume for Canada",
    intro:
      "In Canada the job-search document is a résumé, and it follows strict rules on personal information. Newcomers often lose interviews because their CV still carries a photo, a date of birth or a page of duties. A Canadian résumé is short, achievement-led and tailored to each job.",
    glance: [
      { label: "Length", value: "1–2 pages. One page for students and new graduates." },
      { label: "Photo", value: "No. Leave it off." },
      { label: "Personal details", value: "Name, phone, email, city and province, LinkedIn. No date of birth, marital status, nationality or SIN." },
      { label: "Work authorization", value: "If it helps, one line: \"Permanent Resident\" or \"Open work permit valid until 2027\"." },
      { label: "Spelling", value: "Canadian English (colour, centre) and month-year dates." },
    ],
    sections: [
      "Name and contact details",
      "Summary of qualifications (3–5 lines or bullets)",
      "Work experience, most recent first",
      "Education (with the Canadian equivalent if you have an assessment, e.g. WES)",
      "Skills",
      "Volunteer experience",
      "Certifications",
    ],
    different: [
      {
        title: "Human rights rules shape the résumé",
        body: "Canadian employers can't ask about age, marital status, religion or national origin, so these don't belong on a résumé. A photo invites the same problem.",
      },
      {
        title: "Achievements, with numbers",
        body: "Each bullet starts with an action verb and shows a result: \"Cut month-end close from 8 days to 5\" beats \"Responsible for month-end close\".",
      },
      {
        title: "Volunteer work counts",
        body: "Canadian employers value volunteering, especially for newcomers building local experience. Give it its own section.",
      },
      {
        title: "Tailor it for applicant tracking systems",
        body: "Many Canadian employers screen with an ATS. Use the job ad's own wording for skills and titles, and keep the layout simple.",
      },
    ],
    mistakes: [
      "A photo, date of birth or marital status",
      "Three pages of duties copied from job descriptions",
      "No mention of work authorization when you're applying from abroad",
      "Calling it a \"CV\" for a non-academic job",
      "The same résumé sent to every job",
    ],
    faqs: [
      { q: "Is a CV the same as a resume in Canada?", a: "In Canada, \"résumé\" is the normal word for job applications. \"CV\" is used mostly for academic, research and medical roles." },
      { q: "Should I include a photo on a Canadian resume?", a: "No. Canadian résumés don't include photos." },
      { q: "How long should a Canadian resume be?", a: "One to two pages. Students and new graduates should aim for one." },
      { q: "Should I mention my immigration status?", a: "If you're a permanent resident or hold an open work permit, a short line helps employers know you can start without sponsorship." },
    ],
  },
  {
    slug: "australia",
    name: "Australia",
    short: "Australia",
    word: "resume",
    title: "Australian Resume Format: How to Write a Resume for Australia",
    description:
      "How to format a resume for jobs in Australia: 2–3 pages, no photo, key skills, visa and work rights, and referees. With a free CV builder for Australia.",
    h1: "Australian resume format: how to write a resume for Australia",
    intro:
      "Australian resumes run a little longer than US or Canadian ones and put your work rights up front. Employers want to see quickly whether you can work in Australia, what you've achieved, and who can vouch for you.",
    glance: [
      { label: "Length", value: "2–3 pages is normal. 1–2 pages for students and graduates." },
      { label: "Photo", value: "No. Photos aren't expected." },
      { label: "Personal details", value: "Name, phone, email, suburb and state, LinkedIn. No date of birth or marital status." },
      { label: "Work rights", value: "State them clearly, e.g. \"Australian Permanent Resident\" or \"Temporary Graduate visa (subclass 485), full work rights\"." },
      { label: "Spelling", value: "Australian English (organise, colour) and month-year dates." },
    ],
    sections: [
      "Name, contact details and work rights",
      "Career summary (3–4 lines)",
      "Key skills",
      "Work experience, most recent first",
      "Education",
      "Certifications and licences",
      "Referees (two names, or \"available on request\")",
    ],
    different: [
      {
        title: "Work rights decide the shortlist",
        body: "Many Australian employers won't sponsor. A clear line on your visa and work rights at the top stops your resume being set aside.",
      },
      {
        title: "A key skills section",
        body: "Australian recruiters like a short list of key skills near the top, matched to the selection criteria in the job ad.",
      },
      {
        title: "Referees are checked",
        body: "Reference checks are a normal part of Australian hiring. Have two referees ready, ideally recent managers, and ask them first.",
      },
      {
        title: "Selection criteria for government jobs",
        body: "Public sector roles often ask you to address selection criteria separately. Your resume should give evidence for each one.",
      },
    ],
    mistakes: [
      "Not stating your visa or work rights",
      "A photo or date of birth",
      "A one-page US-style resume that leaves out relevant experience",
      "Listing referees without asking them",
      "Ignoring the selection criteria in the job ad",
    ],
    faqs: [
      { q: "How long should an Australian resume be?", a: "Two to three pages for most people. Graduates and students can use one or two." },
      { q: "Should I put a photo on my resume in Australia?", a: "No. Australian resumes don't usually include a photo." },
      { q: "Do I need referees on an Australian resume?", a: "Most Australian resumes list two referees or say they're available on request. Employers usually check references before an offer." },
      { q: "Should I mention my visa?", a: "Yes. State your visa type and work rights near the top so employers know whether you need sponsorship." },
    ],
  },
];

export function getCvFormat(slug: string): CvFormat | undefined {
  return cvFormats.find((c) => c.slug === slug);
}
