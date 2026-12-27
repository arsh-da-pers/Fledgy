import type { Post } from "@/lib/blog";

// Add new posts to the top of this array. Each post needs a unique `slug`.
export const posts: Post[] = [
  {
    slug: "how-to-write-a-linkedin-summary",
    title: "How to Write a LinkedIn Summary That Gets Noticed",
    description:
      "How to write a LinkedIn summary (About section) that gets noticed by recruiters and hiring managers — a structure that works, real before/after examples, and mistakes to avoid.",
    date: "2026-09-27",
    excerpt:
      "Most LinkedIn summaries get skipped after the first line. Here's a structure that earns the click to \"see more\" — and gives recruiters a reason to reach out.",
    tags: ["linkedin", "career growth", "working professionals", "job search"],
    body: [
      {
        type: "p",
        text: "Your LinkedIn \"About\" section is one of the most under-used pieces of real estate in your career. Recruiters search it, hiring managers skim it before a call, and colleagues read it when they're deciding whether to introduce you to someone. Yet most people either leave it blank, paste in their CV summary word for word, or write three paragraphs of vague self-praise nobody finishes reading. Here's how to write one that actually earns attention — whether you're job hunting now or just want to be found for the next opportunity.",
      },
      { type: "h2", text: "What the About section is actually for" },
      {
        type: "p",
        text: "LinkedIn truncates your About section after roughly two to three lines on desktop, fewer on mobile, before showing a \"see more\" link. That means your opening line has to work as a standalone pitch — most readers never click through past it. Think of the summary less as a biography and more as the answer to a specific question: if someone has ten seconds, why should they care who you are and what you've done? Everything after the fold is there for the smaller number of people who do click through.",
      },
      { type: "h2", text: "A structure that works" },
      {
        type: "p",
        text: "There's no single correct format, but a simple shape covers most cases well:",
      },
      {
        type: "ul",
        items: [
          "**Opening line** — who you are and what you do, specific enough to mean something. Not a job title alone (\"Marketing Manager\") but what that title actually involves and for whom.",
          "**Proof** — two or three concrete outcomes with numbers where you have them. This is the part that separates you from everyone else with the same job title.",
          "**Specialisation** — the niche or angle you're known for, so the reader knows exactly what to think of you for, rather than a generic list of skills.",
          "**A soft close** — what you're currently focused on, open to, or interested in next. This is what turns a passive profile into one that generates messages.",
        ],
      },
      { type: "h2", text: "Front-load the first two lines" },
      {
        type: "p",
        text: "Because of the truncation cutoff, the biggest single fix most people need is moving their best line to the top. \"I am a dedicated professional with over 8 years of experience\" wastes the only guaranteed real estate you get. Lead instead with the thing that would make a stranger want to read on: the specific problem you solve, the result you're known for, or the niche you occupy. Save the scene-setting for after the fold — if it survives the cut at all.",
      },
      { type: "h2", text: "Write it for search, not just for humans" },
      {
        type: "p",
        text: "Recruiters don't only read profiles they stumble onto — many find you by searching LinkedIn Recruiter for specific job titles, skills, tools, and industry terms. If your summary never uses the words a recruiter would actually type in, you can be a perfect match and still never surface. Weave in the exact job titles, tools, certifications, and industry terms relevant to the roles you want, in natural sentences rather than a stuffed keyword list at the bottom. The goal is to read normally to a human while still containing the terms a search would look for.",
      },
      { type: "h2", text: "Common mistakes that make people skip past it" },
      {
        type: "ul",
        items: [
          "Writing in the third person (\"Jane is a results-driven leader...\") — it reads like a press release, not a person, and most readers find it slightly off-putting.",
          "Listing adjectives with no proof: \"passionate,\" \"driven,\" \"strategic thinker\" mean nothing without a specific example attached.",
          "Copy-pasting your CV summary verbatim — LinkedIn is a different format read by a different kind of reader, often earlier in the process and more casually.",
          "Burying the interesting part in paragraph four, after several lines of career history nobody clicked through to see.",
          "Leaving it blank or one line long, which reads as disengaged even if your experience section is strong.",
        ],
      },
      { type: "h2", text: "A quick before-and-after" },
      {
        type: "quote",
        text: "Before: \"Jane is a dedicated marketing professional with a passion for driving results and building brands. She has extensive experience across multiple industries and enjoys collaborating with cross-functional teams.\" After: \"I help mid-size SaaS companies turn a stalled content pipeline into a pipeline of qualified leads. In the last two years I've grown organic traffic 3x for two B2B startups and built the content function from a one-person team into four. Right now I'm focused on lifecycle and retention marketing — and open to conversations about senior content or lifecycle roles.\"",
      },
      { type: "h2", text: "Keep it current as you grow" },
      {
        type: "p",
        text: "A summary written for your last job search quietly goes stale. Revisit it whenever you take on a new kind of project, hit a milestone worth naming, or start angling toward a different next step — the same way you'd update a CV before applying somewhere new. If you're not sure what that next step should be, Fledgy's [career quiz](/careers) can help map out directions that fit your strengths, so your summary points somewhere specific rather than everywhere at once.",
      },
      { type: "h2", text: "Make sure the rest of your story matches" },
      {
        type: "p",
        text: "A strong LinkedIn summary and a weak CV send mixed signals the moment someone checks both. Fledgy's [free CV scorer](/cv) rates your CV against real hiring norms and can generate a recruiter-ready rewrite, so the positioning you've worked out for LinkedIn carries through to the document that actually gets you the interview.",
      },
    ],
  },
  {
    slug: "how-to-write-a-cv-personal-profile",
    title: "How to Write a CV Personal Profile That Actually Gets Read",
    description:
      "How to write a CV personal profile (or professional summary) that makes recruiters keep reading — with a structure, examples, and the mistakes that waste it.",
    date: "2026-12-27",
    excerpt:
      "Your CV's personal profile is the first thing a recruiter reads and the part most people write worst. Here's how to use those three lines properly.",
    tags: ["cv", "job seekers", "career growth"],
    body: [
      {
        type: "p",
        text: "At the top of almost every CV sits a short block of text — a personal profile, professional summary, or career summary — and most of them say nothing. \"Hardworking and motivated professional seeking a challenging role\" could describe anyone, which means it tells a recruiter nothing about why they should keep reading. Done well, those two or three lines are the fastest way to frame everything below them. Done badly, they're a few seconds of a recruiter's attention wasted before they've even reached your experience.",
      },
      { type: "h2", text: "What a personal profile is actually for" },
      {
        type: "p",
        text: "A recruiter decides whether to keep reading your CV within seconds. Your profile's job is to answer three questions fast: who you are professionally, what you're good at, and what you're looking for. It's not a summary of your whole career — it's a pitch, written for the specific role in front of you, not a general-purpose paragraph you paste onto every application.",
      },
      { type: "h2", text: "A structure that works" },
      {
        type: "ul",
        items: [
          "**Line 1 — who you are.** Your role or field plus years of experience, if that's a strength: \"Marketing coordinator with three years' experience in B2B SaaS.\"",
          "**Line 2 — what you're good at, with proof.** One or two concrete strengths backed by a result or scale, not an adjective: \"Led campaigns that grew qualified leads 40% year on year,\" not \"excellent communication skills.\"",
          "**Line 3 — what you want next.** The kind of role or impact you're aiming for, matched to the job you're applying to, not a vague ambition.",
        ],
      },
      { type: "h2", text: "Cut the words that are doing no work" },
      {
        type: "p",
        text: "\"Hardworking,\" \"motivated,\" \"team player,\" \"detail-oriented,\" \"passionate,\" \"dynamic\" — every recruiter has read these hundreds of times, and none of them are checkable. A recruiter can't verify that you're hardworking from a sentence; they can see it from a result. If a word in your profile could describe literally any candidate for any job, replace it with something specific to you or delete it.",
      },
      { type: "h2", text: "Tailor it, don't template it" },
      {
        type: "p",
        text: "The single biggest upgrade most people can make is writing a different profile for each role instead of reusing one. You don't need to rewrite it from scratch each time — keep the facts about yourself constant and change which strengths and goals you lead with, so the opening lines mirror the language and priorities in the job description. A generic profile reads like a generic application, and recruiters can tell.",
      },
      { type: "h2", text: "A quick before-and-after" },
      {
        type: "quote",
        text: "Before: \"Hardworking and enthusiastic graduate seeking an opportunity to develop my skills in a dynamic company.\" After: \"Economics graduate with a first-class degree and two data-analysis internships, looking to apply strong Excel and SQL skills in an entry-level analyst role.\"",
      },
      {
        type: "p",
        text: "The second version is longer only because it's specific — every word is doing something, and a recruiter finishes it knowing exactly who you are and what role you want.",
      },
      { type: "h2", text: "Where it goes wrong" },
      {
        type: "ul",
        items: [
          "Writing it last, as an afterthought, instead of as the sharpest summary of the CV below it.",
          "Padding it to fill space instead of keeping it to two or three tight lines.",
          "Describing what you want from an employer instead of what you offer one.",
          "Repeating, word for word, what your first job title already tells the reader.",
          "Using the exact same profile on every application regardless of the role.",
        ],
      },
      { type: "h2", text: "Check it before you send it" },
      {
        type: "p",
        text: "A strong profile only helps if the rest of the CV backs it up — and it's easy to miss how generic your own writing sounds when you've read it ten times. Fledgy's [free CV scorer](/cv) rates your CV out of 100, flags filler phrases like these, and shows exactly what to tighten. If you're starting from nothing, [Fledgy's CV builder](/cv-builder) will help you write a first draft, profile included.",
      },
    ],
  },
  {
    slug: "how-long-should-a-cv-be",
    title: "How Long Should a CV Be? One Page vs Two (and When Longer Is Fine)",
    description:
      "One page or two? Here's how to decide your CV's length based on experience, country and role — and why length is a symptom, not the real problem.",
    date: "2026-12-20",
    excerpt:
      "\"One page or two?\" is the wrong first question. Here's how to actually decide your CV's length — and why most CVs are too long for the wrong reason.",
    tags: ["cv", "job seekers", "career growth"],
    body: [
      {
        type: "p",
        text: "\"How long should my CV be?\" is one of the most-searched CV questions, and most answers give you a flat rule — one page, always — without saying why, or when that rule stops applying. Length isn't really the problem you're solving. A CV that's too long is almost always a CV that's trying to tell your whole story instead of making the case for one job. Fix that, and the right length tends to follow.",
      },
      { type: "h2", text: "The short answer" },
      {
        type: "p",
        text: "If you have under five years of experience, one page. If you have five or more, one to two pages is normal, and two is fine once you have enough relevant achievements to fill it without padding. Academic CVs, and senior or executive CVs with a long track record, can run longer — but almost nobody in a standard job search needs three pages.",
      },
      { type: "h2", text: "Why recruiters actually care about length" },
      {
        type: "p",
        text: "It's not that a second page is a dealbreaker. It's that length is usually a symptom of a CV that hasn't been edited for the reader. Recruiters skim a CV in seconds before deciding whether to read it properly. A long CV forces them to dig for the parts that matter to this specific role, and most won't bother — they'll just move to the next candidate whose CV made the case faster.",
      },
      { type: "h2", text: "What actually drives the right length" },
      {
        type: "ul",
        items: [
          "**Years of relevant experience** — more roles worth describing in depth means more space, but only if each one is still relevant to the job you want.",
          "**Country norms** — US and Canadian résumés stay close to one page at every level; UK, European, and Gulf CVs commonly run to two.",
          "**Seniority** — a director or executive CV with a long leadership track record can justify two pages where a mid-level CV for the same industry shouldn't.",
          "**How targeted it is** — a CV tailored to one role is naturally shorter than one trying to cover every job you've ever held.",
        ],
      },
      { type: "h2", text: "When one page is genuinely wrong for you" },
      {
        type: "p",
        text: "Cramming fifteen years of relevant, varied experience onto one page usually backfires — the font shrinks, the margins disappear, and the achievements that should stand out get buried in dense paragraphs. If you're forcing content out just to hit one page, and that content is directly relevant to the role, let it run to a clean two pages instead. A well-formatted two-page CV reads better than a cluttered one-page one.",
      },
      { type: "h2", text: "What to cut before you add a page" },
      {
        type: "p",
        text: "Before deciding you need more space, check whether you actually need more space or just need to cut better. Common culprits: an objective statement that says nothing a recruiter couldn't guess, jobs from over 10-15 years ago with little bearing on the role, every responsibility you ever had instead of your best results, and roles unrelated to where you're applying now. Cutting these usually solves the length problem without losing anything that was helping you.",
      },
      { type: "h2", text: "A quick gut check" },
      {
        type: "ul",
        items: [
          "Does every bullet point support the specific job you're applying for? If not, cut or shorten it.",
          "Could a recruiter find your three strongest achievements in the first ten seconds of reading?",
          "Is there a role or section only there because it felt wrong to delete it?",
          "Would a second page add real evidence, or just more detail on things you already covered?",
        ],
      },
      { type: "h2", text: "Get the length right for your situation" },
      {
        type: "p",
        text: "The fastest way to know if your CV is the right length is to get it checked against what recruiters in your target country and level actually expect. Fledgy's [free CV scorer](/cv) rates your CV out of 100, flags where it's running long for the wrong reasons, and shows exactly what to cut or expand — so you're not guessing between one page and two.",
      },
    ],
  },
  {
    slug: "careers-for-introverts",
    title: "Careers for Introverts: How to Find Work That Actually Fits You",
    description:
      "Being an introvert isn't a career limitation to work around — it's a trait that fits some roles better than others. Here's how to find them.",
    date: "2026-12-13",
    excerpt:
      "\"Careers for introverts\" usually gets answered with a list of jobs that hide you from people. The better question is which roles match how you actually work.",
    tags: ["career", "introverts", "personality", "career direction"],
    body: [
      {
        type: "p",
        text: "Search \"careers for introverts\" and you'll get lists of jobs that supposedly keep you away from people — librarian, accountant, programmer. Some of that advice isn't wrong, but it treats introversion as a problem to avoid rather than a trait that fits certain kinds of work better than others. The more useful question isn't \"which jobs have the fewest people in them,\" it's \"which jobs match how I actually work best\" — and that depends on more than where you sit on the introvert–extrovert line.",
      },
      { type: "h2", text: "It's not about avoiding people" },
      {
        type: "p",
        text: "Introversion is about where you get your energy from, not whether you can handle a conversation. Plenty of introverts are good in meetings, give solid presentations, and manage teams — they just need recovery time afterward, and they tend to do their best thinking alone or in small groups rather than in a room full of people talking at once. A job that's quiet on paper but full of constant interruptions, open-plan noise, and unstructured group brainstorming can drain an introvert just as fast as a sales floor. The format of the work matters more than the job title.",
      },
      { type: "h2", text: "What actually matters more than the label" },
      {
        type: "p",
        text: "Before picking a field, it helps to separate out a few things that get lumped together under \"introvert\": how much uninterrupted focus time you need, how you prefer to communicate (written and async vs. live and verbal), how large the groups you work with are, and how much of the day is genuinely unstructured versus planned. Two people can both call themselves introverts and want very different jobs — one wants deep solo work with almost no meetings, the other is fine with regular one-on-ones but can't stand large group calls or constant Slack pings.",
      },
      { type: "h2", text: "Fields where this trait tends to work in your favor" },
      {
        type: "p",
        text: "None of these are guaranteed fits — a bad team or a chaotic employer can make any of them exhausting — but they tend to reward depth, focus, and written communication over constant live interaction:",
      },
      {
        type: "ul",
        items: [
          "**Software engineering and data analysis** — long stretches of focused problem-solving, with collaboration that's often asynchronous (code review, written tickets, documentation).",
          "**Research roles**, academic or applied — reading, analyzing, and writing dominate the day, and most interaction happens in planned discussions rather than constant live contact.",
          "**Accounting, finance, and actuarial work** — detail-heavy, structured, and judged mostly on accuracy rather than how you perform in a room.",
          "**UX research and technical writing** — both involve talking to people, but in focused, one-on-one, scheduled sessions rather than open group settings.",
          "**Laboratory and scientific work, archives, and library and information science** — structured, individually-driven tasks with predictable, limited interaction.",
          "**Software testing and quality assurance** — methodical, detail-focused work that rewards patience over constant visibility.",
        ],
      },
      { type: "h2", text: "Jobs that look extroverted but can still fit" },
      {
        type: "p",
        text: "Some roles that sound like they'd suit an extrovert actually work fine for many introverts, because the interaction is narrow and deep rather than broad and constant. One-on-one tutoring or teaching, therapy and counselling, specialist technical sales (where the value is deep product knowledge, not small talk), and customer success for complex products all involve real conversation — but it's usually one person or a small group at a time, often on a schedule you can prepare for, not a trading floor of nonstop live contact. If a role like this keeps coming up as interesting, don't rule it out just because it sounds people-heavy on the surface.",
      },
      { type: "h2", text: "Questions worth asking before you take a role" },
      {
        type: "p",
        text: "Job titles don't tell you the actual texture of the day-to-day, so ask about the things that determine whether a role will drain you or suit you:",
      },
      {
        type: "ul",
        items: [
          "How many hours a day are typically spent in meetings or calls, and how much of that is unscheduled?",
          "Is communication mostly written and async (docs, tickets, email) or does the team expect fast, constant live replies?",
          "Is the physical or virtual workspace open-plan and noisy, or is there real room for uninterrupted focus time?",
          "Are most interactions one-on-one or small-group, or is the role built around large groups and constant visibility?",
        ],
      },
      { type: "h2", text: "Don't choose by elimination" },
      {
        type: "p",
        text: "The risk with \"careers for introverts\" lists is that they encourage picking a field by ruling things out — anything that sounds social gets crossed off, even if it would genuinely suit you. A better starting point is to map your actual personality, aptitude, and work style together, rather than filtering on one trait alone. Fledgy's free [career-direction test](/journey/start) does exactly that: a short quiz that looks at how you think and work, not just how social you are, and shows you specific directions worth exploring — which you can save and come back to before you commit to anything.",
      },
      {
        type: "p",
        text: "If you already have a few directions in mind and want a faster way in, the [career test landing page](/career-test) explains how it works before you start. Either way, the goal is the same: stop picking a career by what it isn't, and start picking one that actually fits how you work.",
      },
    ],
  },
  {
    slug: "how-to-write-a-resignation-letter",
    title: "How to Write a Resignation Letter (and Leave on Good Terms)",
    description:
      "A practical guide to writing a resignation letter that's professional and brief — what to include, what to leave out, and how to handle the conversation around it.",
    date: "2026-12-06",
    excerpt:
      "Resigning badly can cost you a reference, a network, or a future rehire. Here's how to write the letter and handle the conversation so you leave on good terms.",
    tags: ["resignation letter", "career growth", "working professionals"],
    body: [
      {
        type: "p",
        text: "A resignation letter isn't the place to settle scores or explain every reason you're leaving — it's a short, formal record that you're resigning, when your last day is, and that you're handling the exit professionally. The real work of leaving well happens in the conversation with your manager and in how you spend your notice period, but the letter still matters: it's often the first thing HR files, and sometimes the thing a future reference-checker or rehire manager re-reads years later.",
      },
      { type: "h2", text: "What the letter actually needs to do" },
      {
        type: "p",
        text: "Keep the goal narrow. A resignation letter exists to confirm, in writing, that you're resigning and when your employment ends — nothing more. It's not an exit interview, a list of grievances, or a place to justify your decision. The shorter and more neutral it is, the better it reads months later, whatever your relationship with the company looks like by then.",
      },
      { type: "h2", text: "A structure that works every time" },
      {
        type: "p",
        text: "You don't need to reinvent this. A clean resignation letter covers five things, in this order:",
      },
      {
        type: "ul",
        items: [
          "**A clear statement that you're resigning**, with your job title, right at the top — no need to bury it in a paragraph.",
          "**Your last working day**, calculated from your notice period (check your contract — most roles require two to four weeks).",
          "**A brief thank-you**, one or two sentences, genuine but general — you can be warmer in person or in a separate note if you want to.",
          "**An offer to help with the transition** — handing off documents, training a replacement, or finishing specific projects before you leave.",
          "**Your signature and the date**, even on an email. Keep the whole thing under half a page.",
        ],
      },
      { type: "h2", text: "What to leave out" },
      {
        type: "p",
        text: "Don't explain why you're leaving, criticise your manager or the company, mention your new employer or salary, or use the letter to vent. None of that helps you, and all of it can resurface later — in a reference check, a legal dispute, or simply in someone's memory of you. If you want to give feedback on your way out, do it verbally in an exit interview, where it's expected and less permanent, and even then, keep it specific and constructive rather than personal.",
      },
      { type: "h2", text: "Tell your manager before you send anything" },
      {
        type: "p",
        text: "The letter should never be how your manager finds out you're leaving. Have the conversation first, in person or on a call, and keep it brief and calm: state that you've decided to move on, give your last day, and thank them for the opportunity. Only after that conversation should the written letter or email follow, usually the same day, as the formal record HR needs. Skipping straight to an email — especially late on a Friday — reads as avoidant and tends to be remembered.",
      },
      { type: "h2", text: "Handling a counteroffer without feeling pressured" },
      {
        type: "p",
        text: "Many resignations trigger a counteroffer: more money, a new title, a promise that things will change. Decide beforehand whether you're open to one, because being asked on the spot makes it hard to think clearly. If the real reasons you're leaving are about money alone, a counteroffer might genuinely fix it. If they're about growth, management, or culture, a raise rarely addresses the actual problem — and the reasons that pushed you to look tend to resurface within a year. Whatever you decide, you can take a day to think it over; you don't owe anyone an answer in the room.",
      },
      { type: "h2", text: "Common mistakes that burn bridges" },
      {
        type: "ul",
        items: [
          "**Resigning by text or a one-line email**, with no conversation at all — it's the fastest way to be remembered badly.",
          "**Giving less notice than your contract requires**, which can affect your final pay, your reference, and how the whole exit is remembered.",
          "**Coasting visibly during notice** — disengaging from work the moment you've resigned is noticed, and it's what people recall when your name comes up later.",
          "**Oversharing on the way out**, in the letter, in Slack, or in the exit interview — specific and professional feedback helps; a farewell rant doesn't.",
          "**Not documenting your handover**, leaving whoever inherits your work with no notes, logins, or context.",
        ],
      },
      {
        type: "p",
        text: "However the exit feels in the moment, the letter and the notice period are the last impression you leave — and that impression follows you into references and, sometimes, back into the same industry a few years later. Once you've resigned, it's worth getting your CV in shape before you need it: Fledgy's [free CV scorer](/cv) rates it against real hiring norms and can generate a recruiter-ready rewrite, and if you're not yet sure what you want next, the [career quiz](/careers) can help you figure out the direction before you start applying.",
      },
    ],
  },
  {
    slug: "how-to-negotiate-a-raise",
    title: "How to Negotiate a Raise (Without Threatening to Quit)",
    description:
      "A practical guide to negotiating a raise — researching your market rate, timing the ask, building a case, and what to say when the first answer is no.",
    date: "2026-11-29",
    excerpt:
      "Asking for a raise badly is worse than not asking at all. Here's how to research your number, time the conversation, and actually get a yes.",
    tags: ["salary negotiation", "career growth", "working professionals"],
    body: [
      {
        type: "p",
        text: "Most people either avoid asking for a raise entirely, or ask in a way that's easy to say no to: vague, poorly timed, and backed by feelings rather than numbers. A raise conversation is a negotiation, not a request for a favour, and it goes differently once you treat it that way. Here's how to prepare for one properly and actually improve your odds of a yes.",
      },
      { type: "h2", text: "Know your number before you walk in" },
      {
        type: "p",
        text: "\"I'd like a raise\" is not a negotiating position — it's an opinion. Before you say anything to your manager, find out what your role is actually worth. Check salary benchmarking sites (Glassdoor, Levels.fyi, Payscale, or a sector-specific survey), talk to recruiters who work in your field, and if you can, compare notes with peers at similar companies. You're looking for a realistic range, not a single ambitious figure — then decide on a target number inside that range and a minimum you'd actually accept. Walking in with a specific, defensible number changes the entire tone of the conversation; it signals you've done the work, not just worked up the nerve.",
      },
      { type: "h2", text: "Time it so the answer is more likely to be yes" },
      {
        type: "p",
        text: "The same request lands completely differently depending on when you make it. A few timing rules that actually matter:",
      },
      {
        type: "ul",
        items: [
          "**Ask after a tangible win**, not out of the blue — right after closing a big project, hitting a target, or taking on extra scope, while the impact is fresh.",
          "**Avoid the obvious bad windows** — right after layoffs, during a hiring freeze, or when the company has just missed a public target. Timing doesn't need to be perfect, but it shouldn't be tone-deaf.",
          "**Don't wait only for the annual review.** By the time formal review conversations happen, budgets are often already set. Raise it a few weeks ahead so your manager has time to make a case upward on your behalf.",
          "**Give it room**, not a drive-by. Ask for a dedicated conversation (\"Can we grab 20 minutes to talk about my compensation?\") rather than squeezing it into the end of an unrelated meeting.",
        ],
      },
      { type: "h2", text: "Build a one-page case, not a list of complaints" },
      {
        type: "p",
        text: "Your manager usually has to justify your raise to someone else — finance, their own boss, a budget committee. Make that easy for them. Put together a short, specific summary of impact: outcomes with numbers where possible (revenue influenced, time saved, costs cut, team or scope grown), not just a list of tasks completed. Include market data you found in your research, and if it's relevant, a comparable offer or market rate for your role. Leave personal financial pressure, rent increases, or life events out of the pitch — they're understandable, but they don't move a business decision, and they shift the conversation away from the one argument that actually works: you are worth more than you currently cost.",
      },
      { type: "h2", text: "What to actually say" },
      {
        type: "p",
        text: "Keep the ask direct and unapologetic. A structure that works well in practice: open by stating you'd like to discuss your compensation, walk through two or three concrete pieces of evidence of your impact, state your researched number, and then stop talking and let your manager respond. Resist the urge to soften the number before they've even reacted — undercutting yourself in the same breath as the ask is one of the most common ways people talk themselves down before the conversation even starts.",
      },
      { type: "h2", text: "Handling pushback without folding immediately" },
      {
        type: "ul",
        items: [
          "**\"We don't have the budget right now\"** — ask what would need to be true for budget to open up, and set a concrete date to revisit, rather than letting it drift indefinitely.",
          "**A lowball counter-offer** — it's fine to say the number is lower than you were expecting given your research, and ask what's driving the gap.",
          "**\"Let me think about it\"** — ask for a specific date you'll hear back by, in writing if possible, so it doesn't quietly disappear.",
          "**Never threaten to quit** unless you genuinely mean it and have another offer in hand — an empty threat damages trust far more than it gains leverage.",
        ],
      },
      { type: "h2", text: "If the answer is no" },
      {
        type: "p",
        text: "A flat no with no explanation is a real signal worth paying attention to. But a \"not now\" with a reason is workable — get specific about what would change the answer, and when. If the gap is scope or performance, close it and come back with evidence. If the gap is simply that you're already paid at or above market and the company won't move past that, that's useful information too: it tells you whether the next raise you get here will be meaningfully bigger than cost-of-living, or whether the real move is testing your market value with an external offer.",
      },
      { type: "h2", text: "Keep your options real, not just theoretical" },
      {
        type: "p",
        text: "The strongest negotiating position is having somewhere else to go, even if you never intend to leave — it's hard to ask confidently for your market rate if you've never actually checked what the market would pay you. If you're weighing whether to push harder internally or test the market, Fledgy's [career quiz](/careers) can help you think through which direction actually fits your skills and goals. And if testing the market becomes the real plan, make sure your [CV](/cv) reflects the impact you've been having, not just your job title — Fledgy's free CV scorer can tell you honestly whether it does.",
      },
    ],
  },
  {
    slug: "how-to-succeed-as-a-first-time-manager",
    title: "How to Succeed as a First-Time Manager",
    description:
      "Practical advice for first-time managers: what actually changes about the job, how to handle your first 30 days, and the delegation and feedback mistakes that trip up new managers.",
    date: "2026-11-22",
    excerpt:
      "Getting promoted into management isn't a bigger version of your old job — it's a different one. Here's what actually changes, and how to handle the first few months well.",
    tags: ["management", "career growth", "working professionals", "leadership"],
    body: [
      {
        type: "p",
        text: "Most people get promoted into management because they were the best individual performer on the team — the sharpest engineer, the strongest closer, the analyst everyone went to with hard questions. Then the title changes, and so does the job, except almost nobody explains how much. The skills that earned the promotion — doing excellent work yourself — aren't the skills the new role actually tests. A lot of new managers spend their first six months either micromanaging out of anxiety or quietly retreating into their old habits because that's where they're comfortable. Here's what actually changes, and how to get through the first stretch well.",
      },
      { type: "h2", text: "The job isn't a bigger version of your old one" },
      {
        type: "p",
        text: "This is the adjustment almost no one prepares you for. As an individual contributor, your value came from your own output — the code you shipped, the deals you closed, the reports you produced. As a manager, your output is your team's output, and most of what made you good at the old job barely applies to the new one. You're now responsible for things that don't show up on a task list: whether your team trusts you, whether they're growing, whether the right work gets prioritised, whether a quiet problem gets caught before it becomes a loud one. It's a genuinely different job, not the same one with more authority attached — and treating it like the same job is the single biggest reason new managers struggle.",
      },
      { type: "h2", text: "Your first 30 days: listen before you change anything" },
      {
        type: "p",
        text: "The instinct once you're finally in charge is to fix things immediately — the process that's been annoying you for years, the teammate who seems to be underperforming, the meeting that wastes everyone's time. Resist it for the first month. You've inherited context you don't have yet: history, relationships, and reasons decisions were made that aren't obvious from the outside.",
      },
      {
        type: "ul",
        items: [
          "Run a real one-on-one with every person on your team, and ask what's working, what's frustrating, and what they'd change if they could.",
          "Ask your own manager what success looks like for you in this role specifically, not generally.",
          "Watch how work actually moves through your team before you redesign how it should.",
          "Hold off on big changes until you understand why things are the way they are — even the ones that look obviously wrong at first glance.",
        ],
      },
      { type: "h2", text: "Let go of being the best individual contributor in the room" },
      {
        type: "p",
        text: "The hardest habit to break is stepping in to just do the work yourself, because you can usually do it faster than coaching someone else through it. It feels efficient in the moment and is almost always a mistake. Every time you take a task back instead of developing the person who should own it, you teach your team that you don't trust them with real responsibility — and you spend your time on work a manager shouldn't be doing instead of the work only a manager can do: removing obstacles, making decisions, developing people, and catching problems before they become emergencies. Delegating well doesn't mean disappearing; it means giving clear context and real ownership, then checking in rather than taking over.",
      },
      { type: "h2", text: "Give feedback like it's part of the job, not an occasional event" },
      {
        type: "p",
        text: "New managers tend to avoid feedback until it's unavoidable, which means the first real conversation often happens only after a problem has gotten serious. Feedback works better small, specific, and frequent — both the corrective kind and the positive kind, which gets skipped even more often. \"That update to the client was really clear and caught the risk early\" takes ten seconds and makes someone more likely to do it again. \"That missed the deadline we agreed on — what got in the way?\" asked the same week, not the same quarter, fixes a pattern before it becomes a habit. Vague, rare feedback teaches people nothing either way.",
      },
      { type: "h2", text: "Mistakes that trip up almost every first-time manager" },
      {
        type: "ul",
        items: [
          "Trying to still be everyone's friend in the same way you were as a peer, instead of accepting that the relationship has genuinely changed.",
          "Avoiding hard conversations until they're overdue, which makes them harder to have, not easier.",
          "Measuring your own success by how busy you are instead of by what your team actually produces.",
          "Assuming the skills that got you promoted are the skills you need now, instead of treating management as something to actively learn.",
          "Going quiet with your own manager about how the transition is going, instead of asking for the support most companies genuinely want to give new managers.",
        ],
      },
      { type: "h2", text: "Make sure this is the direction you actually want" },
      {
        type: "p",
        text: "Some people take a management role because it was the only visible way to advance, then realise a year in that they miss doing the work itself more than they expected. That's worth sorting out early, rather than quietly resenting a role you fought to get. If you're not sure whether people management or a deeper individual-contributor track actually fits you better, Fledgy's [career quiz](/careers) can help map that against your real strengths. And once you've been managing for a few months, make sure your [CV](/cv) reflects that scope — leading a team is a different line than doing the work it used to describe.",
      },
    ],
  },
  {
    slug: "visa-and-timeline-mistakes-when-applying-for-jobs-abroad",
    title: "Visa and Timeline Mistakes to Avoid When Applying for Jobs Abroad",
    description:
      "Common visa and application-timeline mistakes job seekers make when applying for work abroad — and how to build a realistic timeline before you start applying.",
    date: "2026-11-15",
    excerpt:
      "Relocating for work is as much a logistics problem as a career one. Here's where international job seekers lose months without realising it — and how to build a timeline that survives a real visa process.",
    tags: ["visa", "job applications", "working abroad", "job seekers"],
    body: [
      {
        type: "p",
        text: "Relocating for a job is as much a logistics problem as a career one, and the mistakes that cost people the role aren't usually about the interview. They're about the calendar. Visa processing, sponsorship realities, and application windows run on their own schedule, independent of how strong a candidate you are, and getting the timing wrong can quietly take an otherwise winnable job off the table. Here's where international job seekers lose time without realising it, and how to build a timeline that actually holds up.",
      },
      { type: "h2", text: "Mistake 1: Researching the visa only after you have an offer" },
      {
        type: "p",
        text: "Most job seekers treat visa logistics as a problem for later — something to figure out once an employer is actually interested. By then, you've lost the ability to shape the process. Some companies won't sponsor at all, some sponsor only for certain roles or seniority levels, and some have an annual quota or application window that may have already closed for the year. Researching this before you apply, not after you're offered the role, lets you target employers who can realistically hire you and avoid pouring weeks into an application that was never going to clear.",
      },
      { type: "h2", text: "Mistake 2: Assuming \"we sponsor visas\" means it's fast" },
      {
        type: "p",
        text: "A job posting that mentions visa sponsorship tells you the company is willing, not that the process is quick. Depending on the country and visa category, processing can run anywhere from a few weeks to the better part of a year, and some routes (like the US H-1B) are capped and decided by an annual lottery rather than how qualified you are. Ask directly, early in the interview process, how long the company's sponsorship process has typically taken for similar hires — a vague answer is itself useful information about how much internal experience they actually have with it.",
      },
      { type: "h2", text: "Mistake 3: Applying to roles your visa route doesn't actually fit" },
      {
        type: "p",
        text: "Many work visas come with conditions that have nothing to do with your skills: a minimum salary threshold, a shortage-occupation list, a licensing requirement, or a restriction on the size or type of sponsoring company. Applying broadly without checking these first means some of your strongest-looking applications were never eligible, however good your CV and interview are. A short search on your target country's official immigration or labour ministry site — not a forum post — is worth doing before, not after, you send the application.",
      },
      { type: "h2", text: "Mistake 4: Letting your current status run out mid-search" },
      {
        type: "p",
        text: "If you're already in the target country on a student or other time-limited visa, the job hunt itself is racing a clock you can't extend. A new work visa rarely clears instantly once you accept an offer — there's usually a gap between signing and being legally authorised to start. Know exactly when your current status expires, and work backward from it: if there's any risk your authorisation lapses before a new visa is approved, you need to start earlier, build in a buffer, or look at bridging options specific to your situation well before the deadline arrives, not in the final weeks.",
      },
      { type: "h2", text: "Build the timeline backward from your target start date" },
      {
        type: "p",
        text: "Once you know roughly how long sponsorship and processing take for your target country and visa category, work backward from the date you actually want to start, rather than forward from today. A few checkpoints that belong on that timeline:",
      },
      {
        type: "ul",
        items: [
          "Confirm sponsorship norms and realistic processing times for your target country and visa category before you apply broadly, not after.",
          "Ask about sponsorship and timeline directly in early interview rounds — it's a reasonable question, not an awkward one.",
          "Build in a buffer of several months beyond the stated processing time; official estimates are frequently optimistic.",
          "If you're already in-country on another visa, map its expiry date against the realistic approval date for the new one, with room to spare.",
          "Have your CV, cover letter, and any required supporting documents ready to move quickly once the right role appears — sponsorship timelines are long enough without adding weeks of your own delay at the start.",
        ],
      },
      { type: "h2", text: "Don't let the application materials be the slow part" },
      {
        type: "p",
        text: "Visa logistics take long enough on their own; the parts of the process you actually control shouldn't add to it. Before you start applying, make sure your [CV](/cv) is ready to send the moment a strong opportunity appears — Fledgy's free CV scorer rates it against real hiring norms for your target country and can generate a recruiter-ready rewrite in minutes. And if you're still weighing which roles or markets are realistically worth the move, the [career quiz](/careers) can help you narrow that down before you spend months on a timeline aimed in the wrong direction.",
      },
    ],
  },
  {
    slug: "how-to-ask-for-a-professional-reference",
    title: "How to Ask for a Professional Reference (and Actually Get a Strong One)",
    description:
      "How to ask for a professional reference the right way — who to pick, what to send them, timing mistakes to avoid, and how to make sure they say something specific.",
    date: "2026-11-08",
    excerpt:
      "A lukewarm or vague reference can quietly sink an offer after a great interview. Here's how to choose the right person, ask well, and set them up to say something specific.",
    tags: ["references", "job applications", "working professionals", "career growth"],
    body: [
      {
        type: "p",
        text: "Most people spend hours on their CV and cover letter, then treat the reference check as an afterthought — a box to tick once the real work is done. That's a mistake. A reference check usually comes right before an offer, which means a flat or vague answer at that stage can undo weeks of strong interviews. Here's how to pick the right person, ask well, and make sure they actually say something useful when the call comes.",
      },
      { type: "h2", text: "Why a vague reference can cost you an offer" },
      {
        type: "p",
        text: "Hiring managers don't call references to confirm you worked somewhere — they already know that from your CV. They're checking for something a résumé and an interview can't fully show: whether you're reliable under pressure, how you actually work with others, and whether anything you said in the interview holds up. A reference who answers in generic, hesitant terms — \"yeah, they were fine, did their job\" — plants a small doubt that's hard to undo, even after a great interview. The goal isn't just getting someone to say yes to being a reference. It's getting someone who will say something specific and genuinely positive when asked.",
      },
      { type: "h2", text: "Who to ask — and who to skip" },
      {
        type: "p",
        text: "The best reference isn't always the most senior person you can name. It's the person who can speak to your actual work in detail.",
      },
      {
        type: "ul",
        items: [
          "**Your direct manager, if the relationship was good.** They saw your day-to-day work and can speak to it with specifics — this is almost always the strongest option.",
          "**A manager from a previous role**, if your current one doesn't know you're looking yet. Completely normal, and most hiring managers expect it.",
          "**A cross-functional partner or client** who can speak to a specific project, especially useful if you worked closely with them on something measurable.",
          "**A senior peer or project lead**, if you haven't had a formal manager in your current setup.",
          "Skip someone senior but distant — a VP who barely knew your name will give a thinner reference than a team lead who worked with you daily, however impressive the title looks on paper.",
          "Skip anyone you haven't spoken to in years, or anyone you're not confident will actually be positive. A hesitant reference is worse than one fewer reference.",
        ],
      },
      { type: "h2", text: "How to actually ask" },
      {
        type: "p",
        text: "Keep the ask short, specific, and easy to say yes — or no — to. Name the role, say why you thought of them, and give them a graceful way out if the timing or fit is wrong for them.",
      },
      {
        type: "quote",
        text: "\"Hi [Name] — I'm interviewing for a [role] at [company], and I'd love to list you as a reference if you're comfortable with that. We worked closely on [specific project], and I think you could speak well to [one or two specific things]. Totally understand if now isn't a good time — just let me know either way.\"",
      },
      { type: "h2", text: "Set them up to say something specific" },
      {
        type: "p",
        text: "A reference who agrees but has no context will fall back on vague praise. Give them a short briefing so they don't have to reconstruct your working relationship from memory on the spot:",
      },
      {
        type: "ul",
        items: [
          "Your current, updated CV, so they can see how you're framing your experience now.",
          "A one- or two-line summary of the role you're applying for and why it's a good next step.",
          "Two or three specific moments or achievements you'd like them to be able to speak to, if asked — not a script, just helpful prompts.",
          "Whether to expect a phone call, an email questionnaire, or an online form, and roughly when.",
        ],
      },
      { type: "h2", text: "Timing: ask before you need it" },
      {
        type: "p",
        text: "Don't wait until an employer asks for references to find out whether your chosen person is willing or available — by then you're often on a tight deadline. Ask as soon as you start interviewing seriously, not after you get an offer contingent on checks. It also helps to keep a running list of two or three people who could vouch for you, updated each time you change roles, so you're never starting from zero when you need one.",
      },
      { type: "h2", text: "Common mistakes that weaken a reference" },
      {
        type: "ul",
        items: [
          "Assuming they remember details they don't — without a briefing, even a strong supporter gives a thin answer.",
          "Not telling them which role or company you're applying for, so their answers don't line up with what you've told the employer.",
          "Choosing status over substance — a senior name who barely knew your work over someone closer to it.",
          "Listing someone without asking first, which can produce an awkward or lukewarm response when they're caught off guard.",
          "Going quiet afterwards — not thanking them, and not telling them how it went. A quick update matters if you'll ever want to ask them again.",
        ],
      },
      { type: "h2", text: "Make the rest of your application match" },
      {
        type: "p",
        text: "A strong reference confirms what the rest of your application already suggests — it doesn't do the convincing on its own. If your [CV](/cv) is the thing getting you to the reference stage, make sure it's making the strongest possible case before it gets there: Fledgy's free CV scorer rates it against real hiring norms and can generate a recruiter-ready rewrite. And if you're not yet sure which roles to be lining references up for in the first place, the [career quiz](/careers) can help narrow that down.",
      },
    ],
  },
  {
    slug: "how-to-write-a-cover-letter-for-jobs-abroad",
    title: "How to Write a Cover Letter for Jobs Abroad",
    description:
      "How to write a cover letter for an international job application — handling visa questions, matching local norms, and the mistakes that signal you're not ready to relocate.",
    date: "2026-10-25",
    excerpt:
      "A cover letter that works for a local job can quietly undermine an international one. Here's how to write one that makes relocating look like an asset, not a risk.",
    tags: ["cover letter", "job applications", "working abroad", "job seekers"],
    body: [
      {
        type: "p",
        text: "Applying for a job in another country adds a layer most cover letter advice doesn't cover: an employer who has to ask themselves not just \"can this person do the job?\" but \"is hiring someone who needs to relocate, and maybe needs sponsorship, worth the extra friction?\" A generic cover letter leaves that question hanging, which is exactly what gets international applications filtered out before anyone reads the CV behind them. Here's how to write one that answers it for them.",
      },
      { type: "h2", text: "Lead with why this country, not just this job" },
      {
        type: "p",
        text: "\"I am excited to apply for this role\" could be written by anyone, anywhere. An employer hiring internationally is quietly screening for commitment — they don't want to invest in relocating or sponsoring someone who's really using the role as a stepping stone elsewhere. Open with a specific, honest reason this market and this move make sense for you: a skill the local industry is known for, a professional community you want to be part of, family or partner ties, or simply a deliberate, well-researched career move. Vague enthusiasm reads as a backup plan; a specific reason reads as a decision.",
      },
      { type: "h2", text: "Address the visa and relocation question before they have to" },
      {
        type: "p",
        text: "Don't bury your work authorization status and hope it doesn't come up — it's one of the first things a hiring manager needs to know, and silence reads as something to hide. If you already have the right to work in the country, say so plainly in one line. If you'll need sponsorship, state it clearly and briefly, rather than hoping the CV implies it: \"I am based in [country] and would require visa sponsorship to relocate\" is a complete, confident sentence. Employers who sponsor routinely aren't scared off by the word — they're scared off by applicants who seem unaware of what relocating actually involves.",
      },
      { type: "h2", text: "Match the tone and format to where you're applying" },
      {
        type: "p",
        text: "Cover letter norms vary more across borders than most applicants expect, and getting them wrong is a quiet tell that you haven't done your homework on the market you're trying to enter.",
      },
      {
        type: "ul",
        items: [
          "**US and Canada** — keep it to one page, confident and achievement-led, first person throughout. Enthusiasm is expected, not seen as overselling.",
          "**UK** — similarly concise, but slightly more measured in tone; let the evidence carry the confidence rather than the adjectives.",
          "**Germany, Netherlands, and much of continental Europe** — more formal and structured, often addressed with a proper salutation and closing; some employers still expect a methodical, qualifications-first style rather than a narrative pitch.",
          "**Gulf and parts of Asia** — formal and respectful in tone, with clear, direct statements of qualifications and availability; ornate language can read as padding rather than polish.",
        ],
      },
      {
        type: "p",
        text: "When in doubt, look at how the company itself writes — its careers page and job ad usually signal the tone it expects back.",
      },
      { type: "h2", text: "Show you understand the local market, not just the company" },
      {
        type: "p",
        text: "A cover letter that only talks about the company can still read as generic if it shows no awareness of the market around it. A line that shows you understand the local industry — a regulation, a trend, a way the sector works differently there than where you are now — does more to prove you've genuinely researched the move than any amount of stated enthusiasm. It also quietly answers the employer's real worry: that you'll arrive, discover the market isn't what you expected, and leave within the year.",
      },
      { type: "h2", text: "Mistakes that make you look like a risky hire" },
      {
        type: "ul",
        items: [
          "Leaving your location and visa status unclear, forcing the reader to guess or dig through your CV for it.",
          "Writing as if you could be applying from anywhere, with no sign you've researched the country or industry you're moving to.",
          "Over-explaining personal reasons for relocating instead of keeping it brief and professional.",
          "Using a format or tone that clashes with local norms — too casual where formality is expected, or needlessly stiff where directness is valued.",
          "Failing to mention notice period, availability to relocate, or timeline, which international employers weigh more heavily than domestic ones.",
        ],
      },
      { type: "h2", text: "Get it checked before you send it" },
      {
        type: "p",
        text: "An international application has less room for error than a local one — there's often no shared network to vouch for you, so the letter and CV have to do all the convincing. Fledgy's [free CV scorer](/cv) rates your CV against real hiring norms for your target country and can generate a recruiter-ready rewrite, so the document sitting behind your cover letter makes the same strong, consistent case. And if you're still weighing which markets or roles actually fit your experience, the [career quiz](/careers) can help narrow that down before you commit to the move.",
      },
    ],
  },
  {
    slug: "how-to-get-strong-recommendation-letters",
    title: "How to Get Strong Letters of Recommendation for University",
    description:
      "How to get strong recommendation letters for university applications: who to ask, how to ask, and what to give them so the letter is specific, not generic.",
    date: "2026-10-18",
    excerpt:
      "A vague recommendation letter can quietly cost you a place. Here's how to choose the right recommenders, ask well, and give them what they need to write something specific.",
    tags: ["recommendation letters", "university applications", "students", "applications"],
    body: [
      {
        type: "p",
        text: "Admissions committees read two kinds of recommendation letters: the generic kind, which could describe almost any decent student, and the specific kind, which makes an application memorable. The difference almost never comes down to how senior or impressive the recommender is. It comes down to who you ask, how you ask, and what you give them to work with. Here's how to get the second kind.",
      },
      { type: "h2", text: "Why a vague letter costs you more than you'd think" },
      {
        type: "p",
        text: "Your grades and test scores already prove you can do the work. A recommendation letter exists to vouch for things a transcript can't show — how you think through a hard problem, how you handle setbacks, how you work with other people. Admissions readers see hundreds of letters every season that say some version of \"she is a hardworking and reliable student,\" and they've learned to read straight past them. What stands out is a letter that describes one real moment: a project you pushed through when it stalled, a question you asked that changed a discussion, a specific way you grew over a term. That kind of detail is the whole job of the letter, and it only happens if the writer actually has something concrete to say.",
      },
      { type: "h2", text: "Pick recommenders who can say something specific, not just someone impressive" },
      {
        type: "p",
        text: "The instinct is to ask whoever has the most senior title willing to say yes — a department head who taught you in a 200-person lecture, a family friend with an important job. Resist it. A recommender who watched you work closely, even in a smaller or less prestigious role, will almost always write a stronger letter than someone who can only confirm your name and a grade.",
      },
      {
        type: "ul",
        items: [
          "A teacher or professor who supervised a project, dissertation, lab, or significant piece of coursework — not just a class you sat in.",
          "A manager, coach, or supervisor who saw you solve a real problem or take initiative, even outside the classroom.",
          "Someone who taught or worked with you in a setting small enough that they actually know how you think, not just your result.",
          "Faced with a choice between someone senior who barely knows you and someone closer to you with a smaller title, pick the second person almost every time.",
        ],
      },
      { type: "h2", text: "How to ask, so you get both a yes and a strong letter" },
      {
        type: "p",
        text: "How you ask shapes the letter you get back almost as much as who you ask. A few habits make the difference:",
      },
      {
        type: "ul",
        items: [
          "Ask in person or over a call, not a one-line email — it signals you take it seriously and gives them a chance to ask questions.",
          "Ask at least four to six weeks before the deadline. Recommenders write better letters when they aren't rushed, and a late ask puts your outcome at the mercy of a stranger's spare evening.",
          "Name the specifics up front: the programme, the deadline, how the letter gets submitted (a portal link, an emailed form, a sealed copy), and roughly how long it should be.",
          "Give them a genuine out — \"I completely understand if you don't have time\" — so a reluctant yes doesn't turn into a rushed, thin letter.",
        ],
      },
      { type: "h2", text: "Hand them a \"brag sheet\" instead of hoping they remember" },
      {
        type: "p",
        text: "Even a recommender who likes you well can't be expected to remember the details of a project from eighteen months ago. Once they say yes, send a short document that does the remembering for them — most strong letters are written from material like this, not from memory alone.",
      },
      {
        type: "ul",
        items: [
          "Your current CV, and a draft of your personal statement or SOP, so they can see the story you're telling and avoid contradicting it.",
          "Two or three specific moments you'd like them to consider — enough detail to jog their memory, not so much that it scripts their words.",
          "The programme name, your intended field of study, and a line or two on why it fits you, so the letter supports the application rather than reading as generic.",
          "The deadline, the exact submission method, and any form they need to fill in alongside the letter.",
        ],
      },
      { type: "h2", text: "Mistakes that quietly weaken a letter" },
      {
        type: "ul",
        items: [
          "Asking too late, which pushes a recommender toward a short, generic letter written in a hurry.",
          "Choosing prestige over closeness — a famous name attached to three vague sentences convinces no one.",
          "Giving no context and assuming they remember details you never actually told them.",
          "Declining to waive your right to view the letter when the form offers the option — in many systems, a waived letter reads as more candid and carries more weight.",
          "Going quiet after they agree, then forgetting to thank them or tell them how it turned out.",
        ],
      },
      { type: "h2", text: "Make sure your own writing tells the same story" },
      {
        type: "p",
        text: "A recommendation letter works best when it reinforces the same case your personal statement or SOP is making, not a different one entirely. Before you ask anyone to write on your behalf, make sure your own statement is in strong shape — Fledgy's [free essay scorer](/essay) gives it an honest score out of 100 with specific feedback on what reads generic versus what could only be about you, so the whole application pulls in the same direction.",
      },
    ],
  },
  {
    slug: "scholarship-essay-tips",
    title: "Scholarship Essay Tips: How to Write One That Actually Gets Read",
    description:
      "Practical scholarship essay tips — how to answer the real prompt, show impact instead of effort, and avoid the generic lines that get essays skimmed and rejected.",
    date: "2026-10-11",
    excerpt:
      "Scholarship committees read hundreds of near-identical essays about \"overcoming challenges.\" Here's how to write one that actually stands out — and gets funded.",
    tags: ["scholarships", "essays", "students", "applications"],
    body: [
      {
        type: "p",
        text: "A scholarship essay has a strange job: convince a stranger, in 500 words or fewer, that you deserve money more than hundreds of other applicants with similarly strong grades. Most essays fail not because the applicant is unqualified, but because the essay reads like the hundred others the reader skimmed that morning. Here's how to write one that doesn't.",
      },
      { type: "h2", text: "What scholarship committees are actually screening for" },
      {
        type: "p",
        text: "Committees aren't looking for the applicant with the most impressive life story. They're looking for evidence that the money will be well spent — that you'll use the opportunity, that your goals are specific and credible, and that you're the kind of person who follows through. A dramatic story with no clear connection to your goals scores worse than a modest one tied tightly to a plan.",
      },
      { type: "h2", text: "Answer the actual prompt, not a generic version of it" },
      {
        type: "p",
        text: "Most applicants have a stock essay about resilience or ambition, and they bend each prompt slightly to fit it. Readers notice immediately. If the prompt asks how you'll use the degree to serve your community, an essay that's really about your childhood with one bolted-on closing sentence about community won't score well, however well written. Reread the actual question after your first draft and check that at least half the essay is answering it directly.",
      },
      { type: "h2", text: "Show impact, not effort" },
      {
        type: "p",
        text: "\"I worked incredibly hard\" is a claim everyone makes. What separates a strong essay is a specific result: what changed because of what you did, for whom, and how you know. This applies just as much to hardship essays as achievement ones — don't just describe the difficulty, show what you did about it and what it taught you that's relevant to your goals now.",
      },
      {
        type: "ul",
        items: [
          "Replace \"I have always been passionate about helping others\" with a specific moment that shows it.",
          "Replace a list of activities with the one or two that mattered most, explained in depth.",
          "Name a number where you honestly can — people tutored, funds raised, hours volunteered, grade improved — but only if it's true and relevant.",
          "End on where you're going, not just where you've been. Committees are funding your next step, not your past.",
        ],
      },
      { type: "h2", text: "A structure that works under a tight word limit" },
      {
        type: "p",
        text: "Scholarship prompts are often shorter than personal statements — 250 to 500 words is common — so there's no room for a slow build-up. A structure that holds up under that limit:",
      },
      {
        type: "ul",
        items: [
          "**One sentence of context** — who you are and the situation the essay is about, stated plainly.",
          "**The specific experience** — one concrete story or example, not three vague ones.",
          "**The reflection** — what it taught you or how it shaped your goals. This is the part generic essays skip.",
          "**The connection to the scholarship** — why this opportunity, specifically, moves you toward that goal.",
        ],
      },
      { type: "h2", text: "Common mistakes that sink strong applicants" },
      {
        type: "ul",
        items: [
          "Reusing one essay for every scholarship without adjusting it to the actual prompt or the organisation's stated values.",
          "Trying to cover your whole life story in 400 words instead of going deep on one example.",
          "Writing about hardship as the whole point, without connecting it to where you're headed next.",
          "Vague goals (\"I want to make a difference\") that could be written by any applicant.",
          "Ignoring the word limit, or padding a short essay with filler to hit it.",
          "Forgetting to proofread — a strong essay with typos reads as careless, not just imperfect.",
        ],
      },
      { type: "h2", text: "If you're applying to several scholarships" },
      {
        type: "p",
        text: "You can reuse a strong core story across applications, but never submit the same essay unedited. Adjust the opening and the closing paragraph to answer each organisation's specific prompt and stated mission — that's usually a ten-minute edit, and it's the difference between an essay that feels aimed at them and one that feels aimed at everyone.",
      },
      { type: "h2", text: "Check it before you submit" },
      {
        type: "p",
        text: "It's hard to tell from the inside whether your essay reads as specific or generic — you already know the backstory, so it feels complete to you even when a stranger would find it thin. Fledgy's [free essay scorer](/essay) gives your scholarship essay an honest score out of 100, with specific feedback on where it reads generic versus where it actually stands out, so you know what to fix before the deadline instead of after the decision letter.",
      },
    ],
  },
  {
    slug: "how-to-build-a-professional-development-plan",
    title: "How to Build a Professional Development Plan (That You'll Actually Follow)",
    description:
      "How to build a professional development plan that actually moves your career forward — setting a real target, finding the skill gap, and turning it into dated action steps.",
    date: "2026-10-04",
    excerpt:
      "Most development plans are a wishlist written once a year and never opened again. Here's how to build one with enough structure that it actually changes what you do on Monday.",
    tags: ["career growth", "working professionals", "professional development"],
    body: [
      {
        type: "p",
        text: "Ask most people for their professional development plan and they'll describe something that exists in theory: a form filled in once a year for HR, or a vague resolution to \"learn more about leadership\" that never turns into an actual Tuesday afternoon. A development plan only earns its name if it changes what you do in the next ninety days, not just what you intend. Here's how to build one with enough structure to survive contact with a busy week.",
      },
      { type: "h2", text: "What a development plan is actually for" },
      {
        type: "p",
        text: "A good plan does three things an aspiration can't: it names a specific target instead of a general direction, it identifies the exact gap between where you are and that target, and it turns the gap into actions with dates attached. Skip any one of the three and you get what most plans are — a document, not a tool.",
      },
      { type: "h2", text: "Step 1: Name a target you can actually picture" },
      {
        type: "p",
        text: "\"Grow in my career\" isn't a target, it's a mood. A usable target is specific enough that you'd recognise it if you saw it: a role, a level, a scope of work, or a kind of problem you want to be trusted with. Give yourself a one-to-two-year horizon — far enough to require real change, close enough to still feel real. If you're genuinely unsure what that target should be, that uncertainty is worth resolving before you plan anything; Fledgy's [career quiz](/careers) can help map your strengths and interests onto specific directions worth aiming at.",
      },
      { type: "h2", text: "Step 2: Find the actual gap, not the comfortable one" },
      {
        type: "p",
        text: "Once you have a target, look honestly at what separates you from someone already there. The gap is rarely just a technical skill — it's often visibility (does leadership know what you're capable of), scope (have you actually run something of that size before), or a specific weak spot you've been quietly avoiding. Ask a manager or someone already in that target role what they'd point to; an outside view catches gaps you've stopped noticing in yourself.",
      },
      {
        type: "ul",
        items: [
          "**Skill gaps** — a technical ability, a tool, or a body of knowledge the target role expects.",
          "**Experience gaps** — you haven't yet done the specific thing at the scale it's done at that level.",
          "**Visibility gaps** — the work is good, but the people who decide on promotions don't know about it.",
          "**Relationship gaps** — you lack a sponsor, a cross-team relationship, or exposure to the people who'd advocate for you.",
        ],
      },
      { type: "h2", text: "Step 3: Turn the gap into dated actions, not intentions" },
      {
        type: "p",
        text: "This is where most plans quietly die. \"Improve my public speaking\" never happens; \"present at the team's monthly review on March 14th\" does, because it has a date and a specific, small next step. For each gap, write the smallest concrete action that moves it forward and attach a deadline within the next four to eight weeks — not the whole goal, just the next step toward it.",
      },
      {
        type: "ul",
        items: [
          "A course or certification with an enrolment date, not just a bookmark — if you're choosing one, it's worth checking it's actually valued in your field before committing time to it.",
          "A specific stretch project you'll volunteer for, named, with the person you'll ask and by when.",
          "A recurring action, like presenting your work once a month, rather than a one-off.",
          "A relationship to build deliberately — a coffee chat, a cross-team project, a specific person to ask for feedback.",
        ],
      },
      { type: "h2", text: "Step 4: Revisit it on a schedule, not when you remember" },
      {
        type: "p",
        text: "A plan that's reviewed once a year, at the same time it was written, never gets corrected along the way. Put a recurring 20-minute check-in on your calendar every quarter: what actually happened, what didn't, and why. Half the value of a development plan is this review — it's where you notice a gap was wrong, a target has shifted, or an action simply wasn't realistic, and adjust before another year passes on autopilot.",
      },
      { type: "h2", text: "Mistakes that quietly sink a plan" },
      {
        type: "ul",
        items: [
          "**Writing goals with no deadline.** Anything without a date attached competes with everything else on your to-do list and loses.",
          "**Listing five priorities at once.** A plan with five fronts rarely moves on any of them; pick one or two gaps to actually close this quarter.",
          "**Confusing busy with progress.** Finishing a course is easy to point to; whether it changed what you're trusted with at work is the real test.",
          "**Writing it for someone else.** A plan built to look good in a review, rather than to genuinely close a gap you believe in, won't survive the weeks when no one's checking.",
          "**Never writing down what changed.** Without a record, a real year of growth can quietly feel like nothing happened — which makes it harder to make the case for what's next.",
        ],
      },
      { type: "h2", text: "Make the progress easy to point to" },
      {
        type: "p",
        text: "A development plan is only half the work — the other half is being able to show what it produced when it matters, whether that's a promotion conversation, a performance review, or a new role elsewhere. Keep a running note of what each closed gap actually changed, in outcomes rather than activities, so it's ready when you need it. And when the next step is a new role rather than a new level in your current one, make sure your [CV](/cv) actually reflects the scope you've grown into, not just the title on the door.",
      },
    ],
  },
  {
    slug: "how-to-prepare-for-a-performance-review",
    title: "How to Prepare for a Performance Review (and Actually Get the Outcome You Want)",
    description:
      "How to prepare for a performance review — gathering evidence, deciding what to ask for, and what to do if it doesn't go the way you hoped.",
    date: "2026-09-28",
    excerpt:
      "Most people walk into a performance review hoping it goes well. The ones who get a raise or promotion out of it usually walked in with a case, not just hope.",
    tags: ["performance review", "career growth", "working professionals"],
    body: [
      {
        type: "p",
        text: "For most people, a performance review feels like something that happens to them: a date goes in the calendar, a manager talks, and they find out afterward whether it went well. The reviews that actually change something — a raise, a promotion, more interesting work — usually look different. The person walking in prepared a case for what they wanted, instead of waiting to hear whether they got it.",
      },
      { type: "h2", text: "What a performance review is actually for" },
      {
        type: "p",
        text: "Companies run reviews to make decisions: who gets a raise this cycle, who's on track for promotion, who takes on more scope next quarter. Your manager is often making that case to their own manager or to HR, sometimes with limited time and limited visibility into everything you did this year. A review isn't just a report card — it's an input into a decision that happens partly without you in the room. Preparing means making sure your manager has what they need to make that case well, rather than assuming they'll remember it for you.",
      },
      { type: "h2", text: "Gather your evidence before the meeting" },
      {
        type: "p",
        text: "Most people underestimate how much they've forgotten by review time. A few weeks before, sit down and reconstruct the year properly:",
      },
      {
        type: "ul",
        items: [
          "**Specific wins with numbers where possible** — revenue, time saved, users affected, projects shipped — not just \"worked on X.\"",
          "**Positive feedback you received**, from managers, peers, or clients, especially anything written down in Slack, email, or a client note.",
          "**Problems you solved that weren't officially your job** — these often carry more weight than routine tasks done well.",
          "**Skills or responsibilities you've taken on since your last review**, even informally.",
          "**Any goals from your last review**, with honest notes on where you delivered and where you didn't.",
        ],
      },
      { type: "h2", text: "Decide what you actually want out of it" },
      {
        type: "p",
        text: "Walking in only hoping for \"a good review\" makes it hard for anyone to act on your behalf. Decide beforehand whether you're aiming for a raise, a title change, a shift in responsibilities, or simply clearer feedback on what's blocking the next step. If you want a raise or promotion specifically, say so directly and early — many managers can't push for something they don't know you're asking for, and by the time budgets or promotion cycles are set, it's often too late to add your name to the list.",
      },
      { type: "h2", text: "How to talk about your work without it feeling like bragging" },
      {
        type: "p",
        text: "The instinct to downplay your own work usually works against you here. The fix isn't to inflate anything — it's to describe impact plainly, in terms of what changed because you did the work: \"this cut processing time by 30%\" reads as information, not boasting, in a way \"I worked really hard on this\" doesn't. Frame contributions around outcomes for the team or company, and let the evidence you gathered do the persuading rather than the adjectives.",
      },
      { type: "h2", text: "If the review doesn't go the way you hoped" },
      {
        type: "p",
        text: "Sometimes the honest outcome of a well-prepared review is finding out you're not getting what you wanted this cycle, or that the company doesn't have room for the path you're aiming at. That's useful information, even if it's disappointing — ask directly what would need to be true for a different outcome next time, and get it in writing if you can. If the answer reveals a bigger mismatch, Fledgy's [free career quiz](/careers) can help you figure out whether the fix is a different role at this company or a different path altogether, and if a move is next, the [free CV scorer](/cv) will tell you how your CV reads to whoever reviews it next.",
      },
      { type: "h2", text: "A short pre-review checklist" },
      {
        type: "ul",
        items: [
          "List your wins from the past cycle with concrete numbers, not just descriptions.",
          "Note feedback you've received and where you can find it in writing.",
          "Decide specifically what outcome you're asking for.",
          "Prepare two or three questions about what's next, not just what happened.",
          "Practise saying your wins out loud once, so they don't come out flat in the room.",
        ],
      },
    ],
  },
  {
    slug: "how-to-tailor-your-cv-to-a-job-description",
    title: "How to Tailor Your CV to Each Job Application (Without Starting From Scratch)",
    description:
      "How to tailor your CV to each job application quickly — what to keep the same, what to change, and a 15-minute routine that works for any role.",
    date: "2026-09-22",
    excerpt:
      "Sending the same CV to every job is quietly costing you interviews. Here's how to tailor it in about 15 minutes, without rewriting the whole thing.",
    tags: ["cv", "job applications", "job seekers", "ats"],
    body: [
      {
        type: "p",
        text: "Most job seekers write one CV and send it to every role, hoping the reader will connect the dots themselves. They usually don't — recruiters and applicant tracking systems reward a document that visibly matches the job in front of them. The good news is that tailoring doesn't mean rewriting your CV from scratch each time; it means changing a specific, small set of things.",
      },
      { type: "h2", text: "Why one CV for every job doesn't work" },
      {
        type: "p",
        text: "A generic CV optimises for being acceptable everywhere, which means it's rarely the strongest option for anywhere in particular. Applicant tracking systems score your CV against the specific wording of the job posting, and a human reader spends the first few seconds looking for proof you're a fit for this role — not just a capable person in general. A CV that clearly hasn't been adjusted at all reads as a signal you didn't look closely at the posting.",
      },
      { type: "h2", text: "What to keep the same every time" },
      {
        type: "p",
        text: "Tailoring works because most of your CV doesn't need to change. Your work history, dates, and core achievements stay fixed — you're not inventing new experience for each application, just deciding what to emphasise and how to describe it. Treat your full CV as a source document you pull from, not something you rebuild each time.",
      },
      { type: "h2", text: "What to change for each application" },
      {
        type: "p",
        text: "A handful of targeted edits does most of the work:",
      },
      {
        type: "ul",
        items: [
          "**Your headline or profile summary** — name the specific role or field, not a generic title.",
          "**The order of your bullets** — move the achievements most relevant to this job nearer the top of each role.",
          "**Keywords and phrasing** — mirror the exact terms the posting uses for skills and tools, since that's often what both ATS software and a quick human scan are looking for.",
          "**Your skills list** — trim it to what's relevant here, rather than every tool you've ever touched.",
          "**Your summary line, if you have one** — connect your background directly to what this specific posting asks for.",
        ],
      },
      { type: "h2", text: "A 15-minute tailoring routine" },
      {
        type: "p",
        text: "You don't need an hour per application. A quick, repeatable pass covers most of the value:",
      },
      {
        type: "ul",
        items: [
          "Read the job posting once and underline the skills and responsibilities that repeat.",
          "Update your headline or summary to reflect the role, using a couple of the posting's own words.",
          "Reorder bullets within each role so the most relevant achievement leads.",
          "Swap in two or three keywords from the posting wherever they honestly apply.",
          "Scan the whole page once more for anything that now reads as irrelevant to this specific job, and cut it.",
        ],
      },
      { type: "h2", text: "Common mistakes when tailoring" },
      {
        type: "ul",
        items: [
          "Keyword-stuffing a skills list with terms you can't actually back up in an interview.",
          "Changing the job titles or dates of your actual history to sound closer to the posting — this reads as dishonest, not tailored.",
          "Tailoring the summary but leaving the bullets underneath generic and unchanged.",
          "Spending so long perfecting one CV that you apply to far fewer roles than you could have.",
        ],
      },
      { type: "h2", text: "Start from a strong base" },
      {
        type: "p",
        text: "Tailoring is one of the highest-leverage things you can do to an application, but it only works if the underlying CV is strong to begin with. Fledgy's [free CV scorer](/cv) rates your base CV against real hiring norms before you start customising it, and if you're not yet sure which roles are worth tailoring toward, the [career quiz](/careers) can help narrow that down first.",
      },
    ],
  },
  {
    slug: "how-to-find-a-mentor",
    title: "How to Find a Mentor (and What to Ask For)",
    description:
      "How to find a mentor who actually helps your career — where to look, how to ask without it feeling awkward, and what to bring to each conversation.",
    date: "2026-09-23",
    excerpt:
      "Everyone says \"find a mentor.\" Almost no one says how, or what to actually ask for once you have one. Here's a practical way to do both.",
    tags: ["mentorship", "career growth", "networking", "job seekers"],
    body: [
      {
        type: "p",
        text: "Almost every career conversation eventually lands on the same advice: \"find a mentor.\" It's true, and it's also nearly useless on its own — nobody tells you how to actually find one, what to say when you do, or what the relationship is supposed to look like once it starts. Here's a practical way to do all three.",
      },
      { type: "h2", text: "Why \"find a mentor\" is such vague advice" },
      {
        type: "p",
        text: "The advice fails because it treats mentorship like a single relationship you either have or don't, when in practice it's usually several looser ones stacked together — someone who gives career advice, someone who reviews your work, someone a few years ahead who answers quick questions when you're stuck. Waiting for one perfect senior figure to formally \"become your mentor\" is why most people never start.",
      },
      { type: "h2", text: "Look for a specific kind of help, not a specific title" },
      {
        type: "p",
        text: "Before you look for a person, get specific about what you actually need: feedback on your work, an introduction into an industry, a sounding board for a decision, or someone who's done the exact job you want next. A senior executive isn't automatically a better mentor than someone two years ahead of you — the person one step ahead often remembers the details of getting there far more clearly than someone a decade out.",
      },
      { type: "h2", text: "Where mentors actually come from" },
      {
        type: "p",
        text: "Most useful mentor relationships start informally, from people already in your orbit:",
      },
      {
        type: "ul",
        items: [
          "A former manager or senior colleague you worked well with, even at a previous job.",
          "Someone a few years ahead of you at the same company, doing the role you want next.",
          "Alumni from your university working in your target field — most are more open to a message than you'd expect.",
          "Professional associations or industry groups, many of which run structured mentorship matching.",
          "A previous professor, coach, or instructor who saw how you work rather than just your CV.",
        ],
      },
      { type: "h2", text: "How to ask without it feeling awkward" },
      {
        type: "p",
        text: "Skip the phrase \"will you be my mentor?\" — it puts a large, undefined commitment on someone who might not know you well yet. Ask for one specific, small thing instead: a 20-minute call about how they got into their role, feedback on a document, or advice on a decision you're facing. A good first ask is easy to say yes to. If the conversation goes well, asking to check in again is a much smaller step than asking for mentorship cold.",
      },
      { type: "h2", text: "What to bring to each conversation" },
      {
        type: "p",
        text: "Once someone is willing to keep talking to you, make their time worth it:",
      },
      {
        type: "ul",
        items: [
          "Arrive with two or three specific questions, not \"any advice you have.\"",
          "Do the background research yourself first — don't ask them to explain something a quick search would answer.",
          "Follow up on what they suggested last time, so they can see their advice landed somewhere.",
          "Say thank you specifically — name what actually helped, not just \"thanks for your time.\"",
        ],
      },
      { type: "h2", text: "Common mistakes that end mentorships early" },
      {
        type: "ul",
        items: [
          "Only reaching out when you need something, then going quiet in between.",
          "Treating every conversation as a request rather than a relationship — ask what they're working on too.",
          "Being vague about your goals, which makes it hard for them to give useful advice.",
          "Disappearing after good advice instead of reporting back on what happened when you used it.",
        ],
      },
      { type: "h2", text: "Know what you're aiming for before you ask" },
      {
        type: "p",
        text: "Mentors give better advice when you can tell them clearly what you're aiming for — a vague \"I want to grow\" gets vague answers back. If you're not sure what direction to point that conversation toward, Fledgy's [career quiz](/careers) can help map your strengths onto specific paths worth asking about. And if a mentor offers to review something concrete, make sure your [CV](/cv) is already in good shape before you hand it over — Fledgy's free CV scorer can catch the obvious issues first, so their feedback goes toward what actually matters.",
      },
    ],
  },
  {
    slug: "how-to-write-a-linkedin-summary-that-gets-noticed",
    title: "How to Write a LinkedIn Summary That Actually Gets Noticed",
    description:
      "How to write a LinkedIn summary (About section) that gets noticed by recruiters and peers — structure, keywords, examples, and mistakes to avoid.",
    date: "2026-09-20",
    excerpt:
      "Most LinkedIn About sections are a wall of job titles nobody reads. Here's how to write one that makes a recruiter, client, or future manager stop scrolling.",
    tags: ["linkedin", "personal branding", "working professionals", "career growth"],
    body: [
      {
        type: "p",
        text: "Your LinkedIn summary — the \"About\" section under your name — is one of the most-read pieces of professional writing you'll ever produce, and most people treat it like an afterthought. It's usually either left blank, copied from a CV, or stuffed with buzzwords like \"passionate\" and \"results-driven\" that say nothing about what you actually do. That's a real cost: recruiters searching LinkedIn read the About section right after your headline, and it's often what decides whether they click through or scroll past. Here's how to write one that holds attention.",
      },
      { type: "h2", text: "What a good summary is actually for" },
      {
        type: "p",
        text: "A LinkedIn summary has a different job than a CV. A CV is read by one person, for one specific role, at one specific moment. Your LinkedIn summary is read by strangers — recruiters searching for candidates, potential clients, conference organisers, future collaborators — who know nothing about you yet and are deciding, in a few seconds, whether you're relevant to them. It needs to work as a stand-alone pitch, not a summary of a document they haven't seen.",
      },
      { type: "h2", text: "Start with who you help, not your job title" },
      {
        type: "p",
        text: "The single biggest upgrade most summaries need is the opening line. \"Marketing Manager with 8 years of experience\" tells a reader your title and tenure — the two things they can already see on your profile. A stronger opening states who you help and how: \"I help B2B software companies turn underperforming email lists into a reliable revenue channel.\" That sentence does real work: it names an audience, a problem, and an outcome, all in one breath.",
      },
      { type: "h2", text: "A structure that holds up" },
      {
        type: "p",
        text: "You don't need to reinvent the format — a simple four-part structure covers almost every case well:",
      },
      {
        type: "ul",
        items: [
          "**Hook (1–2 lines)** — who you help and the outcome you're known for, in plain language, no jargon.",
          "**Proof (2–4 lines)** — the specific experience, numbers, or projects that back up the hook. This is where most people get too vague; a number beats an adjective every time.",
          "**How you work (1–2 lines)** — your approach, specialism, or the kind of problems you're drawn to. This is what makes you memorable rather than interchangeable with anyone in your field.",
          "**Call to action (1 line)** — what you're open to right now: opportunities, conversations, collaborators, speaking, or simply \"open to connecting with anyone working on X.\" Vague profiles get vague interest; specific asks get specific replies.",
        ],
      },
      { type: "h2", text: "Write it in first person, and write it like you talk" },
      {
        type: "p",
        text: "CVs are written in a clipped, third-person-implied style — no \"I\", just verbs and outcomes. A LinkedIn summary is the opposite: it's the one place on your profile where first person and a human voice are expected, and stiff corporate language actually works against you here. \"I\" statements, contractions, and short sentences read as confident and current. A summary that reads like a press release reads like nobody wrote it.",
      },
      { type: "h2", text: "Use the keywords recruiters actually search" },
      {
        type: "p",
        text: "LinkedIn's search and recruiter tools weight the About section, so it's worth including the specific role titles, tools, and skills you want to be found for — the same way you'd tailor a [CV](/cv) to a job description. If you want to be found for \"product manager, fintech,\" those words should appear somewhere in your summary in a natural sentence, not as a bare list at the bottom. Think about the three or four searches you'd want to show up in, and make sure each one is answered somewhere in the text.",
      },
      { type: "h2", text: "Common mistakes that make people scroll past" },
      {
        type: "ul",
        items: [
          "Leaving it blank, or leaving LinkedIn's placeholder-style default text in place — both signal you're not actively engaged with your profile.",
          "Opening with your job title and years of experience instead of what you actually do for people.",
          "Writing a chronological career history — that's what your Experience section is for.",
          "Filling it with unproven adjectives (\"passionate,\" \"driven,\" \"strategic thinker\") instead of specific outcomes.",
          "Writing one dense, unbroken paragraph. Short lines and line breaks are far easier to skim on a phone, where most profiles get read.",
          "Never updating it after a promotion, a pivot, or a new focus — a stale summary undersells where you actually are now.",
        ],
      },
      { type: "h2", text: "A quick before-and-after" },
      {
        type: "quote",
        text: "Before: \"Experienced operations professional with a passion for driving results and building high-performing teams.\" After: \"I run operations for fast-growing logistics companies — most recently cutting a 40-store retailer's stock-outs by 18% by rebuilding their supply-chain reporting. I'm at my best untangling a process nobody's had time to fix. Open to operations leadership roles in retail or logistics.\"",
      },
      { type: "h2", text: "Keep it current as you grow" },
      {
        type: "p",
        text: "The summary that got you your current role probably isn't the one that reflects where you are now. Revisit it after a promotion, a new skill, or a shift in what you want to be known for — a stale profile is one of the quieter reasons strong professionals stop getting inbound interest. If you're not sure what direction to lean into next, Fledgy's [career quiz](/careers) can help map your strengths onto specific paths worth highlighting. And if you're actively applying rather than just building visibility, run the same document discipline over your actual CV — Fledgy's [free CV scorer](/cv) rates it against real hiring norms and can generate a recruiter-ready rewrite.",
      },
    ],
  },
  {
    slug: "how-to-answer-why-this-university",
    title: "How to Answer \"Why This University?\" (Without Sounding Generic)",
    description:
      "How to answer \"why this university\" in your application or essay — how to research beyond the prospectus, a structure that avoids generic answers, and mistakes to avoid.",
    date: "2026-09-13",
    excerpt:
      "\"Great reputation and beautiful campus\" could describe almost any university. Here's how to answer \"why this university?\" in a way that could only be about the one you're applying to.",
    tags: ["applications", "university applications", "students"],
    body: [
      {
        type: "p",
        text: "\"Why this university?\" sounds like the easiest question on the application. It's also the one most applicants answer worst. The tell-tale signs are everywhere: \"excellent reputation,\" \"world-class faculty,\" \"beautiful campus\" — sentences that could be copy-pasted into an essay for almost any university on earth. Admissions readers see hundreds of these a season, and they can spot a generic answer in the first line. Here's how to write one that couldn't have been written for anywhere else.",
      },
      { type: "h2", text: "What this question is actually testing" },
      {
        type: "p",
        text: "\"Why this university?\" isn't really asking you to flatter the institution. It's testing three things: whether you've done real research beyond the homepage, whether your goals genuinely line up with what this specific place offers, and whether you're likely to enrol if admitted. A vague answer fails all three at once — it suggests you haven't looked closely, and that this application is one of twenty identical ones you're sending out.",
      },
      { type: "h2", text: "Do the research before you write a word" },
      {
        type: "p",
        text: "The single biggest difference between a strong answer and a weak one is specificity, and specificity only comes from actual research. Spend an hour on this before you draft anything:",
      },
      {
        type: "ul",
        items: [
          "**Read faculty pages, not just department overviews.** Find one or two professors whose research or teaching genuinely connects to what you want to study, and note exactly what draws you to their work.",
          "**Look for things unique to this programme** — a specific course, a lab, a dual-degree option, a research centre, a study-abroad partnership, or a teaching format (project-based, cohort-based, co-op) that other universities don't offer in the same way.",
          "**Check where graduates actually go.** Career outcomes, notable alumni in your field, or specific employer partnerships can be concrete evidence this university leads where you want to go.",
          "**Note the campus culture facts that matter to you** — not \"vibrant community,\" but a specific society, tradition, or initiative you'd actually want to be part of.",
          "**If you can, talk to a current student or alum.** A detail from a real conversation is something no other applicant will have.",
        ],
      },
      { type: "h2", text: "A structure that avoids the generic-answer trap" },
      {
        type: "p",
        text: "Once you have real material, structure matters less than most people think — but a simple shape works well: state what you want to study or achieve, name one or two specific things about this university that connect to it, and explain why that connection matters to your goals. The connection is the part people skip. Naming a professor means nothing if you don't say what about their work interests you and why.",
      },
      { type: "h2", text: "Common mistakes that give away a generic answer" },
      {
        type: "ul",
        items: [
          "Praising things true of most good universities — rankings, \"passionate faculty,\" \"diverse student body\" — without anything specific to this one.",
          "Naming a professor or course you clearly haven't looked into beyond the title.",
          "Focusing entirely on the university's prestige rather than your own fit and goals.",
          "Writing an answer so interchangeable it could be reused for a rival university by swapping the name.",
          "Ignoring the actual question being asked if the prompt is more specific than a generic \"why us\" (e.g., \"why this programme\" vs. \"why this city\").",
        ],
      },
      { type: "h2", text: "A quick before-and-after" },
      {
        type: "quote",
        text: "Generic: \"I want to attend this university because of its excellent reputation and strong academic programmes.\" Specific: \"I want to work with Professor X's lab on renewable materials research, and the university's joint engineering-business degree would let me pair that with the product-development skills I'd need to bring that research to market.\"",
      },
      { type: "h2", text: "Check your answer before you submit" },
      {
        type: "p",
        text: "The hardest part of writing this section is judging whether it actually sounds specific to a reader who doesn't already know what you meant. Fledgy's [free essay scorer](/essay) gives your personal statement or application essay an honest score out of 100, with specific feedback on where an answer reads generic versus where it reads like it could only be about this university — so you know exactly what to sharpen before you submit.",
      },
    ],
  },
  {
    slug: "career-change-cv",
    title: "How to Write a CV for a Career Change (Step-by-Step Guide)",
    description:
      "How to write a CV for a career change: choosing a target role, translating transferable skills, handling gaps and pay cuts — plus a free AI score before you apply.",
    date: "2026-09-19",
    excerpt:
      "Changing careers isn't a CV formatting problem — it's a translation problem. Here's how to rewrite your CV so a hiring manager in a new field can see, in ten seconds, why you belong there.",
    tags: ["career change", "cv", "transferable skills", "job applications"],
    body: [
      {
        type: "p",
        text: "Most career-change CVs fail for the same reason: they describe a career the reader isn't hiring for. The experience is genuinely relevant, but it's written in the language of the old industry, so the hiring manager has to do the translating — and in a ten-second scan, they won't. This guide walks through how to rewrite your CV for a new field, step by step, including the parts people avoid: gaps, pay cuts, and how to explain why you're switching.",
      },
      { type: "h2", text: "The short answer" },
      {
        type: "p",
        text: "To write a CV for a career change: pick **one** target role, open with a short positioning statement that names it, and then rewrite your existing experience in that field's language — leading with outcomes and transferable skills rather than job titles. Keep a reverse-chronological structure (recruiters and ATS systems expect it), and add one piece of concrete proof — a project, certification, or freelance piece — that shows you've already started doing the new work.",
      },
      { type: "h2", text: "Why a career-change CV is different" },
      {
        type: "p",
        text: "A normal CV answers \"are you good at this job?\" A career-change CV has to answer a harder question first: \"why would we take you over someone who has already done this exact job?\" Hiring managers aren't hostile to switchers — they're risk-averse. Every line of your CV should reduce the perceived risk of hiring you, by showing that the skills transfer, that the motivation is considered rather than impulsive, and that you've already tested the new field in some small, real way.",
      },
      { type: "h2", text: "Step 1: Pick one target role before you touch the CV" },
      {
        type: "p",
        text: "The single most common mistake is writing one broad CV for \"something in tech\" or \"anything in marketing.\" A CV aimed at everything reads as aimed at no one. Choose a specific job title, pull up five real job adverts for it, and highlight the requirements that repeat. Those repeated phrases are your brief: they tell you what to lead with, which keywords matter, and which parts of your history are now the main story instead of a footnote.",
      },
      {
        type: "p",
        text: "If you're still deciding between directions, do that work first — a CV can't fix an unresolved target. Fledgy's free [career quiz](/careers) maps your strengths and interests onto specific paths, so you're rewriting toward one role rather than hedging across three.",
      },
      { type: "h2", text: "Step 2: Replace your summary with a positioning statement" },
      {
        type: "p",
        text: "The top third of the page decides whether the rest gets read. For a career changer, that space shouldn't be a generic profile — it should state where you're going, what you bring from where you've been, and why the two connect. Two or three lines, no adjectives you can't prove.",
      },
      {
        type: "quote",
        text: "Before: \"Hard-working and passionate professional with 6 years' experience, seeking a new challenge in a dynamic organisation.\" After: \"Operations lead moving into data analysis. Six years running supply-chain reporting for a 40-store retailer — built the SQL dashboards that cut stock-outs by 18%. Google Data Analytics certified; looking for an analyst role in retail or logistics.\"",
      },
      { type: "h2", text: "Step 3: Translate your experience into the new field's language" },
      {
        type: "p",
        text: "This is the heart of a career-change CV. The work you did doesn't change; the vocabulary does. Take each bullet and ask what the equivalent activity is called in your target industry — the job adverts from Step 1 give you the exact words.",
      },
      {
        type: "ul",
        items: [
          "**Teacher → corporate training or customer success:** \"taught Year 10 physics\" becomes \"designed and delivered a 30-week curriculum to 120 learners, with termly assessment of outcomes.\"",
          "**Retail or hospitality management → operations:** \"ran a shop floor\" becomes \"managed a 14-person team across rotas, stock forecasting and P&L for a £1.2m site.\"",
          "**Military or public service → project management:** \"led a section\" becomes \"coordinated logistics and personnel for deployments of 30+, under fixed deadlines and audited compliance.\"",
          "**Finance → product or analytics:** \"prepared monthly reports\" becomes \"built the reporting that leadership used to prioritise spend across five business lines.\"",
          "**Admin or coordination → anything:** \"handled scheduling\" becomes \"was the single point of coordination between four departments and 60+ external suppliers.\"",
        ],
      },
      {
        type: "p",
        text: "Rule of thumb: if a bullet only makes sense to someone from your old industry — internal system names, sector jargon, team codes — rewrite it or cut it.",
      },
      { type: "h2", text: "Step 4: Lead with evidence, not job titles" },
      {
        type: "p",
        text: "Your old titles won't impress a new industry, but numbers cross industries intact. Every bullet should show an outcome: what changed, by how much, for whom. \"Responsible for customer complaints\" says nothing; \"cut complaint resolution time from 5 days to 36 hours across a 2,000-ticket backlog\" says you can improve a process — which is what you're actually being hired for.",
      },
      {
        type: "p",
        text: "Keep the structure reverse-chronological. A fully functional, skills-only CV hides your dates, and both recruiters and applicant tracking systems read that as evasion. The safer format for switchers is a hybrid: positioning statement, then a short \"relevant skills and projects\" block aimed at the new role, then your standard dated work history underneath.",
      },
      { type: "h2", text: "Step 5: Close the credibility gap with proof" },
      {
        type: "p",
        text: "One piece of real evidence beats a paragraph of enthusiasm. It doesn't have to be big — a certification with a project attached, a freelance job, a volunteer piece, a public portfolio, an internal project you volunteered for at your current employer. Its job is to prove that you've already done a version of the new work, so the hiring manager isn't betting entirely on potential.",
      },
      {
        type: "ul",
        items: [
          "Put the proof **above** your unrelated work history, not buried at the bottom of the page.",
          "Describe it as work, not study: what you built, the tools used, the result — not just the course name.",
          "One or two strong items is enough. A list of ten half-finished certificates reads as browsing, not commitment.",
        ],
      },
      { type: "h2", text: "Step 6: Handle gaps, pay cuts and the \"why\" honestly" },
      {
        type: "p",
        text: "Career changes often come with a gap, a step down in seniority, or a lower salary band — and trying to disguise any of them usually costs more than explaining them. A single clear line in your positioning statement or cover letter (\"stepping into an analyst role to build on six years of reporting work\") answers the question before it becomes a doubt. For a gap, name it plainly and say what you did with it: retraining, caring responsibilities, a relocation, building the project above. Employers hire people with gaps every day. They hire far fewer people whose timeline looks like it's hiding something.",
      },
      { type: "h2", text: "What to cut" },
      {
        type: "ul",
        items: [
          "Old responsibilities that only matter in your previous industry — compress those roles to one or two lines.",
          "Objective statements about what *you* want from the employer. The top of the CV is for what you offer.",
          "Skills lists padded with Microsoft Word and \"team player.\" Keep the ones the job adverts actually asked for.",
          "Anything over roughly 10–15 years old, unless it's directly relevant to the new target.",
          "Clichés — \"passionate,\" \"dynamic,\" \"results-driven.\" Every switcher writes them, so they signal nothing.",
        ],
      },
      { type: "h2", text: "Before you send it" },
      {
        type: "p",
        text: "The hard part of a career-change CV is that you can't read it the way a stranger in the new industry will — you know all the context that's missing from the page. That's exactly what an outside read is for. Paste yours into Fledgy's free [CV checker](/cv) and you'll get an instant score out of 100 with specific feedback on what a hiring manager sees first, where the evidence is thin, and which lines still read as your old job rather than your next one. It's free to try, and a lot faster than waiting to learn from silence.",
      },
      {
        type: "p",
        text: "The bottom line: a career change isn't a formatting problem, it's a translation problem. Pick one target, say plainly where you're going, and rewrite your history in the language of the job you want — then check it against what the reader actually sees.",
      },
    ],
    faq: [
      {
        q: "How far back should a career-change CV go?",
        a: "Roughly 10 to 15 years, and only in detail where it's relevant to the new role. Recent and relevant experience should take the most space; older or unrelated jobs can be compressed into one line each with title, employer and dates. Keep the timeline complete — shortening entries is fine, deleting years creates unexplained gaps.",
      },
      {
        q: "Should I use a functional (skills-based) CV for a career change?",
        a: "Usually not on its own. Fully functional CVs hide dates and job order, which recruiters read as a red flag and many applicant tracking systems parse badly. A hybrid works better: a short positioning statement and a relevant-skills or projects block at the top, followed by a normal reverse-chronological work history underneath.",
      },
      {
        q: "How do I explain why I'm changing careers on my CV?",
        a: "In one line, near the top, framed as a direction rather than an escape. Name the target role and the thread that connects it to your existing experience — for example, \"operations lead moving into data analysis after six years building supply-chain reporting.\" Save the longer story for the cover letter and the interview.",
      },
      {
        q: "Do I need a cover letter when changing careers?",
        a: "Yes — it matters more for switchers than for anyone else. The CV shows that the skills transfer; the cover letter explains the decision, which is the part a hiring manager is quietly worried about. Keep it to three short paragraphs: why this field, what transfers with evidence, and what you've already done to prepare.",
      },
      {
        q: "Will an applicant tracking system reject a career-change CV?",
        a: "Not for changing careers, but it may score you low if the wording doesn't match the job advert. ATS matching is largely about keywords and clean structure, so mirror the exact terms used in the posting, use standard section headings, avoid tables, columns and text inside images, and submit as a normal .docx or PDF unless told otherwise.",
      },
    ],
  },
  {
    slug: "personal-statement-vs-sop",
    title:
      "Personal Statement vs SOP: What's the Difference? (And Which You Need)",
    description:
      "Personal statement vs statement of purpose (SOP): the real differences, when each is required, and how to write both well — plus a free way to score yours before you apply.",
    date: "2026-09-06",
    excerpt:
      "\"Personal statement\" and \"SOP\" get used interchangeably, but they're not the same document — and sending the wrong kind can quietly cost you a place. Here's the difference, and which your application actually needs.",
    tags: ["applications", "SOP", "personal statement", "study abroad"],
    body: [
      {
        type: "p",
        text: "If you're applying to university abroad, you've probably seen both terms — \"personal statement\" and \"statement of purpose\" (SOP) — sometimes on the same application, sometimes used as if they mean the same thing. They don't. They overlap, but they answer different questions, and writing one when the programme wanted the other is a common, avoidable mistake. Here's the difference in plain terms, and how to tell which you need.",
      },
      { type: "h2", text: "The short answer" },
      {
        type: "p",
        text: "A **personal statement** is about *you* — your story, motivation, and what shaped your interest. A **statement of purpose (SOP)** is about your *purpose* — your academic and research goals, why this specific programme, and what you'll do with it. Personal statements lean personal and narrative; SOPs lean focused and professional. Many strong essays blend both, but knowing which the programme is really asking for tells you where to put the weight.",
      },
      { type: "h2", text: "What a personal statement is" },
      {
        type: "p",
        text: "A personal statement is a short, first-person essay about who you are and why you want to study a subject. It's the standard for most undergraduate applications (including UCAS in the UK) and many taught Master's programmes. Admissions readers use it to understand your motivation, your background, and whether you'll fit and thrive — not just your grades. Good personal statements tell a specific story: a moment, a problem, a turning point that led you here, and evidence you've pursued the subject beyond the classroom.",
      },
      { type: "h2", text: "What a statement of purpose (SOP) is" },
      {
        type: "p",
        text: "An SOP is more focused and forward-looking. It's the norm for graduate study — Master's and especially PhD applications, and most US and Canadian programmes. It answers: what do you want to research or specialise in, why this department and these supervisors, what have you already done that prepares you, and what are your goals afterwards? An SOP reads more like a professional case than a personal story. Committees are checking research fit — whether your interests match what the department actually does.",
      },
      { type: "h2", text: "The key differences at a glance" },
      {
        type: "ul",
        items: [
          "**Focus** — Personal statement: your story and motivation. SOP: your academic/research purpose and fit.",
          "**Where it's used** — Personal statement: undergrad and many taught Master's (UK/Europe common). SOP: graduate study, PhDs, and most US/Canada programmes.",
          "**Tone** — Personal statement: reflective and narrative. SOP: focused, specific, professional.",
          "**What readers want** — Personal statement: who you are and why you'll thrive. SOP: what you'll study, why here, and proof you can do it.",
          "**Programme specificity** — Personal statement: often reusable across similar courses. SOP: usually tailored to each department and its faculty.",
        ],
      },
      { type: "h2", text: "Which one do you need?" },
      {
        type: "p",
        text: "Read the application instructions first — the exact wording tells you which document (and length) they expect. As a rule of thumb:",
      },
      {
        type: "ul",
        items: [
          "**Undergraduate, or a taught Master's in the UK/Europe** → usually a personal statement.",
          "**PhD, research Master's, or most US/Canada graduate programmes** → usually a statement of purpose.",
          "**Asked for both** → keep them distinct: the personal statement carries the story and motivation, the SOP carries the research focus and fit. Don't just resubmit the same essay twice.",
        ],
      },
      { type: "h2", text: "How to make either one stronger" },
      {
        type: "p",
        text: "Whichever you're writing, the fixes are similar: be specific instead of generic, lead with evidence rather than adjectives, and cut the clichés every admissions reader has seen a thousand times. The hardest part is seeing your own draft clearly — you're too close to it. Before you submit, get an honest, outside read.",
      },
      {
        type: "p",
        text: "Fledgy's free tools do exactly that. Paste your essay into the [personal statement checker](/personal-statement-checker) or the [SOP checker](/sop-checker) and get an instant score out of 100 with specific, no-fluff feedback on what's working and what's holding it back — the same [essay scoring engine](/essay) behind both, tuned to what admissions readers actually look for. It's free to try, and it's a lot cheaper than finding out from a rejection.",
      },
      {
        type: "p",
        text: "The bottom line: a personal statement and an SOP aren't interchangeable. Work out which your programme wants, put the weight where that document expects it, and pressure-test the draft before it's the version a committee reads.",
      },
    ],
  },
  {
    slug: "how-to-explain-a-career-gap-on-your-cv",
    title: "How to Explain a Career Gap on Your CV (Without Apologising for It)",
    description:
      "How to explain a career gap on your CV — how to frame it, whether to address it in your cover letter, and what to say in an interview if it comes up.",
    date: "2026-08-31",
    excerpt:
      "A gap on your CV isn't a red flag by itself — how you present it is. Here's how to frame it, whether to mention it upfront, and what to say if it comes up.",
    tags: ["cv", "career gap", "job seekers", "career changers"],
    body: [
      {
        type: "p",
        text: "Redundancy, illness, caregiving, a failed business, burnout, travel, further study that didn't lead anywhere obvious — there are a hundred honest reasons for a gap in your work history, and almost none of them are the problem employers imagine. What actually costs candidates interviews isn't the gap itself; it's leaving it unexplained and hoping no one notices, or over-explaining it in a way that reads as an apology. Here's how to handle it well.",
      },
      { type: "h2", text: "Recruiters notice gaps less than you think — but they do notice silence" },
      {
        type: "p",
        text: "A short gap, a few months, rarely raises an eyebrow. A longer one, six months or more, usually gets a second look — not because it's disqualifying, but because an unexplained blank space invites the reader to guess, and people tend to guess worse than the truth. A one-line explanation closes that gap before it becomes a question mark.",
      },
      { type: "h2", text: "Decide where it belongs" },
      {
        type: "ul",
        items: [
          "**On the CV itself** — for a gap tied to something concrete (parental leave, caregiving, study, illness, travel), a short line in the timeline is often enough: \"2023–2024: Career break — full-time caregiving.\" No lengthy justification needed.",
          "**In the cover letter** — if the gap is relevant to the role or you want to frame it positively (a return-to-work programme, a deliberate career change), a sentence or two here works better than crowding the CV.",
          "**Saved for the interview** — if it's more personal (burnout, a layoff you're still processing, a business that didn't work out), a brief, matter-of-fact line prepared for the interview is often the better call than putting it in writing at all.",
        ],
      },
      { type: "h2", text: "Frame it as time used, not time lost" },
      {
        type: "p",
        text: "Even an unplanned gap usually involved something: courses, volunteering, freelance projects, caregiving that built real organisational and crisis-management skills, or simply a clear-eyed reason for stepping back. Naming it briefly turns a blank space into a data point, without turning your CV into a confession. You don't owe a full account — you owe enough that the reader isn't left guessing.",
      },
      { type: "h2", text: "What to say in the interview" },
      {
        type: "p",
        text: "Keep it short, factual, and forward-looking: what happened, in one sentence, and then what you're looking for now. \"I stepped back for eighteen months to care for a family member; I'm now looking to get back into a role like this one\" says everything a hiring manager needs and nothing they don't. Rehearse it so it comes out calm and brief — the biggest tell of an unresolved gap isn't the gap, it's a candidate who visibly dreads the question.",
      },
      { type: "h2", text: "Mistakes that make a gap look worse than it is" },
      {
        type: "ul",
        items: [
          "Leaving the timeline blank and hoping no one does the maths on the dates.",
          "Fudging dates to hide a gap — inconsistencies are far more damaging than the gap itself if they're caught.",
          "Over-explaining in writing what a single calm sentence in the interview would cover better.",
          "Sounding apologetic or defensive, as if a gap needs forgiveness rather than a simple explanation.",
          "Failing to show what you did with the time, even briefly, when there's something genuinely worth naming.",
        ],
      },
      { type: "h2", text: "Get the rest of the CV working as hard as possible" },
      {
        type: "p",
        text: "A well-handled gap stops being the story the moment the rest of your CV is strong. Fledgy's [free CV scorer](/cv) rates your CV against real hiring norms and can generate a recruiter-ready rewrite, so the roles either side of the gap — and everything else on the page — make the strongest possible case for you.",
      },
    ],
  },
  {
    slug: "best-certifications-to-advance-your-career",
    title: "Best Certifications to Advance Your Career (by Field)",
    description:
      "Which professional certifications are actually worth your time and money by field — tech, project management, data, marketing, HR, and finance — and how to pick one.",
    date: "2026-09-06",
    excerpt:
      "Not every certification pays off. Here's how to tell which ones are worth the time and money, broken down by field, and how to put one to work once you have it.",
    tags: ["certifications", "career growth", "working professionals"],
    body: [
      {
        type: "p",
        text: "A certification is a bet: weeks or months of study and a fee, in exchange for a credential you hope moves the needle on a promotion, a raise, or a career change. Some bets pay off fast. Others sit on a CV doing nothing because the field doesn't rate them or you picked one for the wrong reason. Here's how to tell the difference, field by field, and how to actually use one once you've earned it.",
      },
      { type: "h2", text: "When a certification is worth it — and when it isn't" },
      {
        type: "p",
        text: "Certifications work best in three situations: the field has a widely recognised standard (accounting, project management, cloud platforms), you're changing fields and need a credible signal fast, or a specific role formally requires one. They work poorly as a substitute for experience, as a way to avoid the harder work of building a portfolio, or when you're chasing a credential nobody in your target industry actually asks about. Before you enrol, search a handful of real job postings in your target role and see whether the certification appears as a requirement or a plus — that's a better signal than any ranking article, including this one.",
      },
      { type: "h2", text: "By field: tech and IT" },
      {
        type: "ul",
        items: [
          "**Cloud** — AWS Certified Solutions Architect, Microsoft Azure Fundamentals/Administrator, or Google Cloud's Associate Cloud Engineer. Whichever cloud your target employers actually run.",
          "**Security** — CompTIA Security+ for a first credential, CISSP once you have real experience behind you.",
          "**Data** — Google Data Analytics Certificate or Microsoft's Power BI credentials for analysts; a portfolio of real projects still matters more than the badge itself.",
        ],
      },
      { type: "h2", text: "By field: business, project management, and finance" },
      {
        type: "ul",
        items: [
          "**Project management** — PMP (Project Management Professional) is the recognised standard for experienced PMs; CAPM is the entry-level version if you don't yet meet PMP's experience requirement.",
          "**Agile** — Certified ScrumMaster (CSM) or PMI-ACP, common in tech and product organisations.",
          "**Finance** — CFA for investment and asset management; CPA (or your country's equivalent) for accounting; both are long, serious commitments that genuinely change what roles you're eligible for.",
          "**General business** — a short, credible course in financial modelling or Excel/SQL fluency often does more for an early-career professional than a broad, generic \"business certificate.\"",
        ],
      },
      { type: "h2", text: "By field: marketing and HR" },
      {
        type: "ul",
        items: [
          "**Marketing** — Google Analytics and Google Ads certifications (free, widely recognised), HubSpot's inbound and content marketing certificates.",
          "**HR** — SHRM-CP or PHR for HR generalists and people managers, both well recognised by recruiters in the US and increasingly beyond it.",
        ],
      },
      { type: "h2", text: "How to choose between two options" },
      {
        type: "p",
        text: "When you're torn between certifications, weigh three things: how often it appears in real job postings for the role you want, how much study time it actually needs versus what you can realistically give it, and whether it's issued or recognised by a body employers in your field trust. A well-known, moderately impressive certification you finish is worth more than a prestigious one you abandon halfway through.",
      },
      { type: "h2", text: "Put it to work once you have it" },
      {
        type: "ul",
        items: [
          "Add it to your CV and LinkedIn headline the day you pass, not \"eventually.\"",
          "Use it as a concrete reason in your next promotion conversation — a new skill is evidence you're already closer to the next level.",
          "Apply what you learned to a real project at work within weeks, while it's fresh, so it becomes a story rather than just a line item.",
          "If it's aimed at a career change, mention it explicitly in your cover letter and CV summary, since it's doing the work experience normally would.",
        ],
      },
      { type: "h2", text: "Make sure it actually shows up on your CV" },
      {
        type: "p",
        text: "A new certification only helps if it's positioned clearly — buried in a long skills list, it does nothing. If you're not sure where a new certification should sit or how to phrase it, Fledgy's [free CV scorer](/cv) rates your CV against real hiring norms and can generate a recruiter-ready rewrite. And if you're weighing which certification fits your longer-term direction in the first place, the [career quiz](/careers) can help narrow that down before you spend the time and money.",
      },
    ],
  },
  {
    slug: "how-to-ask-for-a-promotion",
    title: "How to Ask for a Promotion (and What to Do If the Answer Is Not Yet)",
    description:
      "How to ask for a promotion — building your case, timing the conversation, what to say, and how to keep growing if the answer is \"not yet.\"",
    date: "2026-08-30",
    excerpt:
      "Waiting to be noticed rarely works. Here's how to build the case, time the conversation, and keep growing even if the answer isn't yes yet.",
    tags: ["career growth", "promotion", "working professionals"],
    body: [
      {
        type: "p",
        text: "Most people wait to be noticed. They put their head down, do good work, and assume someone above them is quietly tracking it and will eventually offer more money or a bigger title. Sometimes that happens. More often, the people who get promoted are the ones who made the case for themselves clearly, at the right time, in the right way. Here's how to do that without it feeling like office politics.",
      },
      { type: "h2", text: "Build the case before you ask" },
      {
        type: "p",
        text: "A promotion request is really a proposal: you're asking the business to invest more in you, and you need to show why that's a good bet. Vague confidence (\"I've been here two years and work hard\") doesn't move anyone. Specific, remembered impact does.",
      },
      {
        type: "ul",
        items: [
          "**Track outcomes, not tasks.** \"Managed the client onboarding process\" is a task. \"Cut onboarding time from three weeks to nine days, reducing early churn\" is an outcome — the kind a manager can repeat to their own boss.",
          "**Collect it as you go.** Keep a running note of wins, numbers, and positive feedback the month they happen. Trying to reconstruct a year of impact the night before a review never works as well.",
          "**Show you're already operating at the next level.** The strongest case isn't \"I'll grow into this role\" — it's \"here's where I've already been doing it.\" Mentoring juniors, owning a project beyond your title, or making decisions your role wasn't designed for all count.",
          "**Know the gap, not just your strengths.** Look honestly at what separates you from people already at the next level — scope, visibility, a specific skill — and address it directly rather than hoping no one notices.",
        ],
      },
      { type: "h2", text: "Time it deliberately" },
      {
        type: "p",
        text: "Don't wait for an annual review to be the first time your manager hears you want more. By then, budgets and headcount decisions are often already made. Raise your intent to grow well before the formal cycle — a quarter ahead is a reasonable rule of thumb — so your manager has time to build a case for you, not just react to one.",
      },
      { type: "h2", text: "How to have the conversation" },
      {
        type: "p",
        text: "Frame it as a discussion about growth, not an ultimatum. Ask directly what it would take to reach the next level, and listen for specifics rather than accepting a vague \"let's see how it goes.\" A useful structure: state your interest in growing into a specific role or level, walk through two or three concrete examples of impact, then ask what gap remains between where you are and where you want to be. Ending with an open question — rather than a demand — keeps the conversation collaborative and gives your manager room to become an advocate.",
      },
      { type: "h2", text: "Common mistakes that stall the conversation" },
      {
        type: "ul",
        items: [
          "Comparing yourself to a coworker's raise or title instead of making the case on your own impact.",
          "Asking once and then going quiet for a year, instead of checking in on progress regularly.",
          "Leading with tenure (\"I've been here three years\") instead of evidence of growth.",
          "Making it purely about money when the real blocker is scope or level — solve the actual gap first.",
          "Being vague when your manager asks what you want next. Know your target title or scope going in.",
        ],
      },
      { type: "h2", text: "If the answer is \"not yet\"" },
      {
        type: "p",
        text: "A \"not now\" isn't a rejection if you leave the conversation with a clear list of what needs to change and a rough timeline to revisit it. Write down exactly what was said, agree on a check-in date, and then go close the gap — take on the project, build the skill, or get the visibility that was missing. The difference between people who get promoted on the second try and those who don't usually isn't talent; it's whether they actually closed the specific gap they were given.",
      },
      { type: "h2", text: "Keep growing, even between promotions" },
      {
        type: "p",
        text: "Not every step forward needs a new title. Broader ownership, a stretch project, or a skill that makes you harder to replace all compound over time — and they're also exactly what you'll cite in your next promotion case. If you're not sure which direction offers the most growth from where you sit, Fledgy's [career quiz](/careers) can help map out paths that fit your strengths and interests. And when a bigger move — a new role, a new company — is actually next, make sure your [CV](/cv) reflects the level you've been operating at, not just the title on the door.",
      },
    ],
  },
  {
    slug: "how-to-answer-tell-me-about-yourself",
    title: "How to Answer \"Tell Me About Yourself\" in an Interview",
    description:
      "How to answer \"Tell me about yourself\" in an interview — what interviewers really want, a simple present-past-future formula, an example, and mistakes to avoid.",
    date: "2026-08-09",
    excerpt:
      "It's the first question and the most fumbled. Here's a simple formula for answering \"tell me about yourself\" — what to include, what to cut, and an example.",
    tags: ["interviews", "job applications", "careers"],
    body: [
      {
        type: "p",
        text: "\"Tell me about yourself\" is almost always the first question — and one of the most fumbled. It isn't an invitation to recite your life story or read your CV aloud. It's your chance to set the tone and frame everything that follows. Here's how to answer it well.",
      },
      { type: "h2", text: "What the interviewer actually wants" },
      {
        type: "p",
        text: "They're not testing your memory of your own CV. They want a quick, relevant sense of who you are professionally and why you're sitting in that chair. A good answer is short — 60 to 90 seconds — focused on the role, and it ends by pointing forward to why you're excited about this job.",
      },
      { type: "h2", text: "The present–past–future formula" },
      {
        type: "p",
        text: "The simplest structure that works every time: where you are now, how you got here, and where you want to go — tied to this role.",
      },
      {
        type: "ul",
        items: [
          "**Present** — your current role or status in one line: \"I'm a final-year computer science student\" or \"I'm a marketing coordinator with three years in B2B.\"",
          "**Past** — the one or two experiences that led you here and are relevant to this job. Not everything — just what matters.",
          "**Future** — why this role, at this company, is the natural next step. This is where you show you actually want it.",
        ],
      },
      { type: "h2", text: "A quick example" },
      {
        type: "quote",
        text: "\"I'm a final-year business student. Over the last two years I've run marketing for our 400-member entrepreneurship society and interned at a fintech startup, where I grew their newsletter from 500 to 4,000 subscribers. I loved the analytical side of that work — which is exactly why this data-focused marketing role caught my eye.\"",
      },
      { type: "h2", text: "Common mistakes" },
      {
        type: "ul",
        items: [
          "Starting at birth — \"I was born in…\". Begin with where you are now.",
          "Reciting your entire CV line by line — they've already read it.",
          "Being so vague it could describe anyone (\"I'm a hard worker who loves challenges\").",
          "Rambling past 90 seconds. Prepare it, time it, and stop.",
          "Forgetting to connect your answer to this specific role.",
        ],
      },
      { type: "h2", text: "Prepare it — don't memorise it word for word" },
      {
        type: "p",
        text: "Write out your present–past–future, then practise it aloud until it feels natural rather than recited. You want the structure locked in and the delivery loose, so it sounds like you and not a script.",
      },
      { type: "h2", text: "Point your answer at the right target" },
      {
        type: "p",
        text: "The best \"tell me about yourself\" answers are aimed at a specific kind of role — which is hard if you're still unsure what you're going for. If that's you, Fledgy's [career quiz](/careers) suggests paths that fit how you actually think and work, so you know exactly what to aim your pitch at.",
      },
    ],
  },
  {
    slug: "how-to-write-a-cv-with-no-experience",
    title: "How to Write a CV With No Experience (Student & Graduate Guide)",
    description:
      "How to write a strong CV with no work experience — what actually counts, which sections to lead with, and how to turn projects and activities into achievements.",
    date: "2026-08-09",
    excerpt:
      "No jobs yet? You still have plenty to work with. Here's how to build a CV that reads like a strong candidate — using projects, coursework, and activities.",
    tags: ["cv", "students", "graduates"],
    body: [
      {
        type: "p",
        text: "Every job seems to want experience, and you can't get experience without a job. It's the most frustrating catch-22 in job hunting — but a strong CV with \"no experience\" is absolutely possible. You have more to work with than you think; the trick is knowing what counts and how to present it.",
      },
      { type: "h2", text: "You have more experience than you think" },
      {
        type: "p",
        text: "\"Experience\" isn't only paid, full-time jobs. Coursework, group projects, volunteering, part-time and casual work, clubs and societies, side projects, competitions, and freelancing all count. Employers hiring for entry-level roles expect this — they're looking for evidence of skills and attitude, not a decade of job titles.",
      },
      { type: "h2", text: "Lead with your strengths, not your gaps" },
      {
        type: "p",
        text: "With little work history, open with a short personal profile (two or three lines) and your education. The profile says who you are, what you're good at, and what you're looking for. Then let education, projects, and skills carry the weight that job titles normally would.",
      },
      { type: "h2", text: "Sections that do the heavy lifting" },
      {
        type: "ul",
        items: [
          "**Personal profile** — a tight two-to-three line summary aimed at the specific role.",
          "**Education** — degree, relevant modules, strong grades, and any notable coursework or dissertation.",
          "**Projects & coursework** — describe what you built or solved and the result, just as you would a job.",
          "**Volunteering & activities** — leadership, teamwork, and reliability shown in real settings.",
          "**Skills** — tools, software, languages, and certifications relevant to the role.",
        ],
      },
      { type: "h2", text: "Turn activities into achievements" },
      {
        type: "p",
        text: "The mistake is listing what you were part of. Instead, show what you did and what changed. \"Member of the events society\" says little; \"Organised a 120-person event and grew attendance 30% on the previous year\" shows initiative and results — exactly what a first employer wants to see.",
      },
      { type: "h2", text: "Common mistakes" },
      {
        type: "ul",
        items: [
          "Leaving gaps blank instead of filling them with projects, study, or volunteering.",
          "Writing \"no experience\" or apologising for it — never draw attention to it.",
          "Listing duties instead of outcomes, even for non-work activities.",
          "Sending one generic CV everywhere instead of tailoring the profile and skills to each role.",
          "Running over one page when you don't need to.",
        ],
      },
      { type: "h2", text: "Check it before you apply" },
      {
        type: "p",
        text: "When you don't have work history to fall back on, presentation matters even more. Fledgy's [free CV scorer](/cv) rates your CV against real hiring norms, flags weak phrasing, and can generate a recruiter-ready rewrite — so a light-on-experience CV still reads like a strong candidate.",
      },
    ],
  },
  {
    slug: "how-to-write-a-statement-of-purpose-sop",
    title: "How to Write a Statement of Purpose (SOP) for Master's Applications",
    description:
      "How to write a Statement of Purpose (SOP) for Master's and PhD applications — a structure that works, what admissions committees look for, and the mistakes to avoid.",
    date: "2026-08-09",
    excerpt:
      "Your SOP is where you argue why this programme and why you. Here's a structure that works, what committees actually score, and the mistakes that sink strong applicants.",
    tags: ["statement of purpose", "sop", "graduate applications"],
    body: [
      {
        type: "p",
        text: "A Statement of Purpose (SOP) carries your graduate application. Your grades and test scores get you considered; the SOP is where you argue, in your own words, why this programme and why you. This guide covers what admissions committees look for, a structure that works, and the mistakes that sink otherwise strong applicants.",
      },
      { type: "h2", text: "What an SOP actually is" },
      {
        type: "p",
        text: "An SOP is a focused, forward-looking essay — usually 800–1,200 words — explaining your academic background, your motivation for the field, and what you want to do next. Unlike an undergraduate personal statement, it leans heavily on specifics: research interests, projects, and the exact reasons this department fits your goals.",
      },
      { type: "h2", text: "A structure that works" },
      {
        type: "ul",
        items: [
          "**Opening** — a specific hook: the problem, question, or moment that pulled you toward the field. Skip the childhood-dream cliché.",
          "**Academic background** — the coursework, projects, and research that prepared you, framed as a progression rather than a list.",
          "**Research or professional experience** — what you did, what you found, and what it taught you about the questions you want to pursue.",
          "**Why this programme** — name specific professors, labs, or courses and connect them to your goals. This is where generic SOPs lose.",
          "**Goals** — what you intend to do during and after the degree, concretely enough to be believable.",
        ],
      },
      { type: "h2", text: "What admissions committees are really scoring" },
      {
        type: "p",
        text: "Committees read for fit and focus: does your background support your stated goals, and do your goals match what this programme offers? A brilliant essay aimed at the wrong department still gets rejected. Every paragraph should reinforce that you belong in that specific room.",
      },
      { type: "h2", text: "Common SOP mistakes" },
      {
        type: "ul",
        items: [
          "Writing one generic SOP and just swapping the university name — reviewers spot it instantly.",
          "Listing achievements without explaining what they taught you or why they matter.",
          "Spending half the essay on your childhood instead of your research direction.",
          "Vague goals (\"I want to make an impact\") that could apply to anyone.",
          "Ignoring the word limit or the programme's specific prompt.",
        ],
      },
      { type: "h2", text: "Check your SOP before you submit" },
      {
        type: "p",
        text: "Once you have a draft, you're too close to judge it objectively. Fledgy's [free SOP checker](/sop-checker) scores your statement of purpose out of 100 and gives specific feedback on structure, focus, and fit — so you know exactly what to sharpen before the deadline.",
      },
    ],
  },
  {
    slug: "sop-vs-personal-statement",
    title: "SOP vs Personal Statement: What's the Difference?",
    description:
      "SOP vs personal statement — what's the difference, when you need each, and how to write the right one for graduate, undergraduate, or UCAS applications.",
    date: "2026-08-09",
    excerpt:
      "\"SOP\" and \"personal statement\" aren't the same document. Here's how to tell them apart — and write whichever one your programme is actually asking for.",
    tags: ["statement of purpose", "personal statement", "applications"],
    body: [
      {
        type: "p",
        text: "\"SOP\" and \"personal statement\" get used interchangeably, but for many applications they are different documents with different jobs — and mixing them up can cost you. Here's how to tell them apart and write whichever one your programme is actually asking for.",
      },
      { type: "h2", text: "The short version" },
      {
        type: "p",
        text: "A Statement of Purpose is programme- and goal-focused: your academic direction, research interests, and why this specific course fits. A personal statement is broader and more personal: who you are, what shaped you, and the qualities you bring. SOPs dominate graduate and most US applications; personal statements are common for undergraduate and UK (UCAS) applications.",
      },
      { type: "h2", text: "How they differ" },
      {
        type: "ul",
        items: [
          "**Focus** — SOP: your goals and research fit. Personal statement: your story and character.",
          "**Tone** — SOP: professional and specific. Personal statement: reflective and personal.",
          "**Content** — SOP: coursework, projects, professors, plans. Personal statement: motivation, growth, wider context.",
          "**Where you'll meet them** — SOP: Master's, PhD, most US programmes. Personal statement: undergrad, UCAS, some scholarships.",
        ],
      },
      { type: "h2", text: "When a programme just says \"essay\"" },
      {
        type: "p",
        text: "If the prompt is vague, let the questions guide you. Asking about your goals and fit? Write an SOP. Asking who you are or what motivates you? Write a personal statement. When in doubt, lead with specifics and back every claim with evidence — that works for both.",
      },
      { type: "h2", text: "The one rule that applies to both" },
      {
        type: "quote",
        text: "Show, don't tell. \"I'm passionate about research\" means nothing; describing the project that kept you up at night means everything.",
      },
      { type: "h2", text: "Get either one scored before you send it" },
      {
        type: "p",
        text: "Whichever you're writing, an outside read helps most. Fledgy scores both — try the [SOP checker](/sop-checker) for graduate statements or the [essay scorer](/essay) for personal statements, each with specific, honest feedback out of 100.",
      },
    ],
  },
  {
    slug: "cv-vs-resume-difference",
    title: "CV vs Resume: What's the Difference (and Which Do You Need)?",
    description:
      "CV vs resume — the real difference, what each includes, and which one to send depending on your country and the role you're applying for.",
    date: "2026-08-09",
    excerpt:
      "In some countries they mean the same thing; in others they don't. Here's the difference between a CV and a resume — and which one to send where.",
    tags: ["cv", "resume", "job applications"],
    body: [
      {
        type: "p",
        text: "\"CV\" and \"resume\" are often used as if they mean the same thing — and in some countries they do. But send the wrong format for the wrong market and you can look out of step before anyone reads a word. Here's the difference and how to know which one to use.",
      },
      { type: "h2", text: "The core difference" },
      {
        type: "p",
        text: "A resume is a short, targeted summary — usually one page — tailored to a specific job. A CV (curriculum vitae) is longer and more comprehensive, covering your full academic and professional history. In the US and Canada, \"resume\" is the default for most jobs and \"CV\" means the long academic version. In the UK, Europe, and much of Asia and the Middle East, \"CV\" is simply the everyday word for what Americans call a resume.",
      },
      { type: "h2", text: "CV vs resume at a glance" },
      {
        type: "ul",
        items: [
          "**Length** — Resume: one page (sometimes two). CV: two or more pages, as long as it needs to be.",
          "**Purpose** — Resume: one specific job. CV: a full record, common in academia and research.",
          "**Content** — Resume: only the most relevant experience. CV: education, publications, projects, the full history.",
          "**Region** — \"Resume\" is US and Canada. \"CV\" is the UK, Europe, Asia, and the Middle East (and academia everywhere).",
        ],
      },
      { type: "h2", text: "Which one should you send?" },
      {
        type: "ul",
        items: [
          "Applying to a company job in the US or Canada? Send a one-page **resume**.",
          "Applying in the UK, Europe, India, or the Gulf? They'll call it a **CV**, but they usually mean the short, targeted version — keep it to one or two pages.",
          "Applying for academic, research, or PhD roles anywhere? Send a full **academic CV**.",
        ],
      },
      { type: "h2", text: "The mistake that costs interviews" },
      {
        type: "p",
        text: "The real error isn't the label — it's sending a long, unfocused document when the employer wanted a tight, tailored one. Whatever it's called in your market, lead with results, match the role, and cut anything that doesn't earn its place.",
      },
      { type: "h2", text: "Get yours checked against local norms" },
      {
        type: "p",
        text: "Not sure your document fits the market you're applying to? Fledgy's [free CV checker](/cv-checker) scores it against real hiring norms for your target country and can generate a recruiter-ready rewrite — so it lands the way it should, wherever you send it.",
      },
    ],
  },
  {
    slug: "how-to-write-a-cover-letter-that-gets-read",
    title: "How to Write a Cover Letter That Actually Gets Read",
    description:
      "A practical guide to writing a cover letter that recruiters actually read — structure, what to include, what to cut, and the mistakes that get you filtered out.",
    date: "2026-08-02",
    excerpt:
      "Most cover letters get skimmed for ten seconds, if that. Here's how to write one that earns the read — whether you're a new graduate, a career changer, or a seasoned professional.",
    tags: ["cover letter", "job applications", "careers"],
    body: [
      {
        type: "p",
        text: "A cover letter is the one part of your application where you get to speak directly to a human. Done well, it turns a stack of qualifications into a person a recruiter wants to meet. Done badly — or worse, copied and pasted — it does nothing at all. This guide covers what to write, what to cut, and how to make sure yours earns the ten seconds it gets.",
      },
      { type: "h2", text: "Do you even need one?" },
      {
        type: "p",
        text: "Not every application asks for a cover letter, and a generic one is worse than none. But when a role is competitive, a specific, well-aimed letter is often the tiebreaker between two similar CVs. If you're going to write one, write one that could only have been sent to this employer for this job.",
      },
      { type: "h2", text: "A structure that works" },
      {
        type: "ul",
        items: [
          "**The opening** — skip \"I am writing to apply for.\" Lead with why this specific role or company genuinely interests you, in one concrete sentence.",
          "**The proof** — pick two or three achievements that map directly to what the job needs, and show the result, not just the task.",
          "**The fit** — connect what you've done to what they're trying to do. Show you understand the role beyond its title.",
          "**The close** — a short, confident sign-off that invites the next step, without begging for it.",
        ],
      },
      { type: "h2", text: "Match the letter to the job description" },
      {
        type: "p",
        text: "Read the posting and note the words it repeats — the skills, tools, and outcomes it keeps coming back to. Those are the recruiter's priorities. Your letter should echo them honestly, backed by real examples. This isn't keyword-stuffing; it's answering the question they actually asked.",
      },
      { type: "h2", text: "Show results, not adjectives" },
      {
        type: "p",
        text: "Anyone can call themselves \"hard-working\" and \"detail-oriented.\" Recruiters have read those words a thousand times and they mean nothing. Replace them with evidence: what you did, and what changed because you did it. \"Detail-oriented\" is a claim; \"cut reporting errors to near zero over a quarter\" is proof.",
      },
      { type: "h2", text: "Common mistakes that get you filtered out" },
      {
        type: "ul",
        items: [
          "Reusing one letter for every application and forgetting to change the company name.",
          "Summarising your whole CV instead of choosing the few points that matter here.",
          "Writing three dense paragraphs no one will read — keep it under a page, ideally well under.",
          "Making it all about what you want, instead of what you'd bring.",
          "Addressing it to \"To Whom It May Concern\" when a two-minute search would find a name.",
        ],
      },
      { type: "h2", text: "Pair it with a CV that backs it up" },
      {
        type: "p",
        text: "A great cover letter opens the door, but the recruiter's next click is your CV — and if that doesn't deliver, the letter was wasted. Fledgy's [free CV scorer](/cv) rates your CV against real hiring norms and can generate a recruiter-ready rewrite, so the two documents tell one strong, consistent story. Get that right before you hit send.",
      },
    ],
  },
  {
    slug: "personal-statement-guide-international-students",
    title:
      "How to Write a Personal Statement for University (International Student Guide)",
    description:
      "A step-by-step guide to writing a university personal statement as an international student — structure, what admissions tutors look for, and common mistakes to avoid.",
    date: "2026-07-27",
    excerpt:
      "Your personal statement is often the only place admissions tutors hear your voice. Here's how to structure one that stands out — written for students applying from outside the US and UK.",
    tags: ["personal statement", "university applications", "admissions"],
    body: [
      {
        type: "p",
        text: "For most international students, the personal statement is the hardest part of the application — and the most important. Your grades and test scores put you in the pile; your statement decides whether you come out of it. This guide walks through a structure that works, what admissions tutors actually look for, and the mistakes that quietly sink strong candidates.",
      },
      { type: "h2", text: "Start with a specific moment, not a summary" },
      {
        type: "p",
        text: "The weakest openings announce the essay: \"I have always been passionate about engineering.\" The strongest ones drop the reader into a specific moment — a problem you tried to solve, a question you couldn't let go of. Specificity signals authenticity, and authenticity is what separates you from thousands of applicants writing the same sentences.",
      },
      { type: "h2", text: "A structure that works" },
      {
        type: "ul",
        items: [
          "**The hook** — a concrete moment or question that shows genuine interest in your subject.",
          "**The evidence** — what you did about it: reading, projects, work, competitions. Show, don't claim.",
          "**The reflection** — what you learned and how your thinking changed. This is where most applicants are thin.",
          "**The fit** — why this course, and why now. Connect your interest to what the programme actually offers.",
        ],
      },
      { type: "h2", text: "What admissions tutors are really scoring" },
      {
        type: "p",
        text: "Beyond enthusiasm, reviewers look for evidence of independent thought, the ability to reflect, and a realistic sense of what the course involves. Every paragraph should answer a silent question: \"So what does that tell me about this applicant?\"",
      },
      { type: "h2", text: "Common mistakes to avoid" },
      {
        type: "ul",
        items: [
          "Listing achievements without reflection — a CV in prose form.",
          "Trying to sound impressive with formal, stiff language instead of your own voice.",
          "Ignoring the word limit or burying your best point on the last line.",
          "Writing the same statement for very different courses.",
        ],
      },
      { type: "h2", text: "Get an honest score before you submit" },
      {
        type: "p",
        text: "Once you have a draft, the hardest thing is judging it objectively — you're too close to it. Fledgy's [free essay scorer](/essay) gives your personal statement an honest score out of 100 with specific, country-aware tips, so you know exactly what to fix before you submit. It's built for international applicants, not just US and UK ones.",
      },
    ],
  },
  {
    slug: "cv-mistakes-international-students",
    title: "7 CV Mistakes International Students Make (and How to Fix Them)",
    description:
      "The most common CV mistakes international students make when applying abroad — from formatting to phrasing — and exactly how to fix each one.",
    date: "2026-07-20",
    excerpt:
      "A CV that works in one country can quietly fail in another. Here are seven mistakes that cost international students interviews — and how to fix them.",
    tags: ["cv", "resume", "job applications"],
    body: [
      {
        type: "p",
        text: "CV conventions are not universal. A résumé that lands interviews at home can quietly get filtered out abroad because it breaks unwritten local rules. Here are seven of the most common mistakes international students make, and how to fix each one.",
      },
      { type: "h2", text: "1. Ignoring the target country's norms" },
      {
        type: "p",
        text: "Length, whether to include a photo, and how personal to get all vary by country. A US résumé is usually one page with no photo; some European CVs expect both. Always match the norms of where you're applying, not where you're from.",
      },
      { type: "h2", text: "2. Describing duties instead of results" },
      {
        type: "p",
        text: "\"Responsible for social media\" tells a recruiter nothing. \"Grew Instagram following 40% in three months\" tells them everything. Lead with outcomes and numbers wherever you can.",
      },
      { type: "h2", text: "3. Weak, repetitive verbs" },
      {
        type: "ul",
        items: [
          "Replace \"helped with\" and \"worked on\" with precise verbs: led, built, launched, analysed, redesigned.",
          "Start every bullet with a verb, not with \"I\" or \"Responsible for\".",
        ],
      },
      { type: "h2", text: "4. Burying the relevant experience" },
      {
        type: "p",
        text: "Recruiters spend seconds on a first pass. Put the most relevant experience near the top, and cut anything that doesn't support the role you're applying for.",
      },
      { type: "h2", text: "5. Formatting that breaks in screening software" },
      {
        type: "p",
        text: "Tables, text boxes, and unusual fonts can scramble your CV inside applicant tracking systems. A clean, simple layout is safer and reads better on any screen.",
      },
      { type: "h2", text: "6. Typos and inconsistent tenses" },
      {
        type: "p",
        text: "Use past tense for past roles and present tense for current ones — and keep it consistent. A single obvious typo can undo an otherwise strong CV.",
      },
      { type: "h2", text: "7. Never getting a second opinion" },
      {
        type: "p",
        text: "You can't proofread your own blind spots. Fledgy's [free CV scorer](/cv) rates your CV against your target country's hiring norms and can generate a recruiter-ready rewrite — a fast way to catch every mistake on this list before an employer does.",
      },
    ],
  },
  {
    slug: "how-to-choose-a-career-path",
    title: "How to Choose a Career Path When You're Not Sure Yet",
    description:
      "A practical framework for choosing a career path or degree when you feel unsure — how to weigh your strengths, interests, and options as a student.",
    date: "2026-07-13",
    excerpt:
      "Feeling stuck on what to study or do next is normal. Here's a practical way to narrow it down without pretending you have it all figured out.",
    tags: ["career", "students", "decisions"],
    body: [
      {
        type: "p",
        text: "\"What do you want to do?\" is a stressful question when the honest answer is \"I don't know yet.\" The good news: you don't need certainty to make a good next move. You need a way to narrow the field. Here's a practical framework.",
      },
      { type: "h2", text: "Separate interests from strengths" },
      {
        type: "p",
        text: "The things you enjoy and the things you're naturally good at overlap, but they aren't the same. Careers that sit in the overlap tend to be the most sustainable. List both honestly before you rule anything in or out.",
      },
      { type: "h2", text: "Test cheaply before you commit" },
      {
        type: "ul",
        items: [
          "Shadow someone, do a short internship, or take one online course before committing years to a field.",
          "Treat each experiment as data, not a verdict — you're collecting evidence about fit.",
        ],
      },
      { type: "h2", text: "Widen the options before you narrow them" },
      {
        type: "p",
        text: "Most people choose from the three or four careers they've heard of. Spend time deliberately discovering roles you didn't know existed — the right fit is often something you couldn't have named at the start.",
      },
      { type: "h2", text: "Factor in studying and working internationally" },
      {
        type: "p",
        text: "If you're planning to study or work abroad, weigh visa realities, demand for the field in your target country, and how transferable the qualification is. A path that's obvious at home may look very different across borders.",
      },
      { type: "h2", text: "Get a starting point in a few minutes" },
      {
        type: "p",
        text: "If you're staring at a blank page, a structured starting point helps more than another late-night search. Fledgy's [career quiz](/careers) combines a personality profile and an aptitude check to suggest paths that match how you actually think and work — whether you're a student, changing careers, or growing in your field.",
      },
    ],
  },
];
