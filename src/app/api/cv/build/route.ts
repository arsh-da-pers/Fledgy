import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";
import { logFeedback } from "@/lib/logFeedback";
import {
  checkAndRecordUsage,
  refundUsage,
  isValidEmail,
  isThrowawayEmail,
  FREE_LIMIT,
} from "@/lib/usage";
import { hasProduct, consumeIteration, refundIteration } from "@/lib/entitlements";
import { CV_BUILD_ITERATIONS, PAYWALLS_ENABLED } from "@/lib/products";
import { STAGES, isStage, ALL_QUESTION_IDS } from "@/lib/cvBuilderQuestions";
import { recordToolUse } from "@/lib/leads";

export const runtime = "nodejs";

// The "Make my CV" builder, for people with no CV to score yet.
//
// FREE (one run per email): the blueprint for the target country — length,
// section order, conventions — the opening profile paragraph, and two ways to
// strengthen it, taken from the BOTTOM of the model's impact-ranked list (the
// same rank-then-slice rule as every other tool). The full CV is never
// generated on a free run, so there is nothing to read out of the network tab.
//
// PAID (cv_build, 3 rebuilds): the complete CV, every tip, and the typeset PDF
// on the page.
//
// REFUND BOUNDARY, same as /api/cv/generate: every check that can fail for
// reasons the visitor isn't responsible for — validation, the API key, building
// the client — happens BEFORE a free use or a paid rebuild is spent, and any
// failure after spending hands it back.

const MARKER = "===CV===";
const MAX_ANSWER = 2500;
const FREE_TIPS = 2;

function clean(v: unknown, max: number): string {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

function extractJson(text: string) {
  const match = text.match(/\{[\s\S]*\}/);
  if (!match) throw new Error("No JSON found in model response");
  return JSON.parse(match[0]);
}

type Blueprint = { pages: number; sections: string[]; conventions: string[] };

export async function POST(req: NextRequest) {
  // Exactly one of these is set once something has been spent, so the catch
  // below knows what to give back.
  let freeSpent: string | null = null;
  let paidSpent: string | null = null;

  try {
    const body = await req.json();
    const email = clean(body.email, 200);
    const country = clean(body.country, 80);
    const field = clean(body.field, 120);
    const name = clean(body.name, 80);
    const stage = body.stage;
    const rawAnswers: Record<string, unknown> =
      body.answers && typeof body.answers === "object" ? body.answers : {};

    if (!email || !isValidEmail(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email so we can save your CV." },
        { status: 400 }
      );
    }
    if (isThrowawayEmail(email)) {
      return NextResponse.json(
        {
          error:
            "That looks like a temporary email address. Please use one you can actually receive mail at.",
        },
        { status: 400 }
      );
    }
    if (!country) {
      return NextResponse.json(
        { error: "Please tell us the country you're applying in." },
        { status: 400 }
      );
    }
    if (!field) {
      return NextResponse.json(
        { error: "Please tell us the role or field you're aiming for." },
        { status: 400 }
      );
    }
    if (!isStage(stage)) {
      return NextResponse.json(
        { error: "Please pick where you are right now." },
        { status: 400 }
      );
    }

    // Label each answer with the question it answers, for the model. Only the
    // ids this stage actually asks are accepted.
    const asked = STAGES[stage].questions;
    const answered = asked
      .filter((q) => ALL_QUESTION_IDS.has(q.id))
      .map((q) => ({ q, a: clean(rawAnswers[q.id], MAX_ANSWER) }))
      .filter((x) => x.a);
    const totalChars = answered.reduce((n, x) => n + x.a.length, 0);
    if (answered.length < 2 || totalChars < 80) {
      return NextResponse.json(
        {
          error:
            "Tell us a bit more — answer at least two of the questions, a line or two each. Small things count.",
        },
        { status: 400 }
      );
    }

    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json(
        {
          error:
            "This deployment doesn't have an ANTHROPIC_API_KEY set yet. Add one in the project's environment variables to enable the CV builder.",
        },
        { status: 500 }
      );
    }
    const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

    // ---- Decide what this run is, then spend for it. Nothing above spends.
    let full: boolean;
    let iterationsLeft: number | undefined;

    if (!PAYWALLS_ENABLED) {
      // Everyone reads as entitled, so consumeIteration would always allow:
      // meter against the free cap instead, or this is an uncapped spend hole.
      const free = await checkAndRecordUsage(email, "cv_build");
      if (!free.allowed) {
        return NextResponse.json(
          {
            paywall: true,
            error: `You've used your ${FREE_LIMIT} free CV build${FREE_LIMIT === 1 ? "" : "s"}.`,
          },
          { status: 402 }
        );
      }
      freeSpent = email;
      full = true;
    } else if (await hasProduct(email, "cv_build")) {
      const it = await consumeIteration(email, "cv_build");
      if (!it.allowed) {
        logFeedback({ tool: "cv_build_exhausted", email });
        return NextResponse.json(
          {
            exhausted: true,
            error: `You've used all ${CV_BUILD_ITERATIONS} of your rebuilds. Your last version is still yours to download.`,
          },
          { status: 403 }
        );
      }
      paidSpent = email;
      full = true;
      iterationsLeft = it.remaining;
    } else {
      const free = await checkAndRecordUsage(email, "cv_build");
      if (!free.allowed) {
        logFeedback({ tool: "waitlist", email, hitTool: "cv_build" });
        return NextResponse.json(
          {
            paywall: true,
            error: `That's your ${FREE_LIMIT} free CV blueprint used.`,
          },
          { status: 402 }
        );
      }
      freeSpent = email;
      full = false;
    }

    await recordToolUse(email, "cv_build");

    const material = answered
      .map(({ q, a }) => `## ${q.label}\n${a}`)
      .join("\n\n");

    const prompt = `You are Fledgy, a CV writer specialised in CROSS-CULTURAL hiring norms. This person has NEVER had a CV, or is rebuilding from scratch. Their stage: ${STAGES[stage].title}. Below are their own answers to a guided interview. Your job is to build their first CV for ${country}, aimed at: ${field}.

RULES — NON-NEGOTIABLE:
- Use ONLY facts from their answers. Never invent an employer, a degree, a date, a grade, a number or an achievement.
- Where a number or detail would make a line much stronger and the answers don't give it, write a bracketed gap for them to fill, e.g. [add: how many students] — never a made-up figure.
- First-timers undersell. Ordinary things (a family shop, tutoring, a college fest, a final-year project) ARE experience: frame them honestly and with strong action verbs, never as filler.
- Follow ${country}'s real conventions: section order, length, whether a photo/date of birth/nationality belongs, date formats, tone, and the right word (CV vs résumé).
- ${name ? `Their name is ${name}.` : "Use [Your Name] for their name."} Put the contact line as bracketed placeholders ([Phone] · [Email] · [City, Country] · [LinkedIn]) — they fill those in themselves.

THEIR ANSWERS:
"""
${material}
"""

Return your answer in exactly two parts.

PART 1 — valid JSON only, in this shape:
{
  "blueprint": {
    "pages": <integer: the right page count for this person in ${country}>,
    "sections": ["<section heading in the order ${country}'s recruiters expect>", "..."],
    "conventions": ["<one ${country}-specific convention this CV follows and why, one short sentence>", "<another>", "<another>"]
  },
  "profile": "<the opening profile / summary paragraph for the top of the CV, 2-4 sentences, specific to them and to ${field}>",
  "tips": ["<the single step that would most strengthen this CV in the next month>", "<the next>", "<...>", "<the least significant>"]
}
Give 3 conventions and 5 tips. ORDER THE TIPS BY IMPACT, STRONGEST FIRST — this ordering is load-bearing, so weigh it. Never mention free, paid or unlocking.
${
  full
    ? `
PART 2 — on its own line write exactly ${MARKER} and then the complete CV as clean plain text: section headings in UPPER CASE, simple line breaks between entries, bullets starting with "- ". Open with the name, then the contact line, then the profile from Part 1. Keep it inside the page count you chose at roughly 500 words per page. No commentary, no markdown, nothing after the CV.`
    : `
Do NOT write the CV itself. Stop after the JSON.`
}`;

    let parsed: { blueprint: Blueprint; profile: string; tips: string[] };
    let cvText = "";
    const msg = await anthropic.messages.create({
      model: "claude-sonnet-5",
      max_tokens: full ? 3200 : 1000,
      // Sonnet 5 thinks by default and thinking tokens come out of
      // max_tokens — which returned no text block at all and burned a run for
      // nothing. Leave this disabled.
      thinking: { type: "disabled" },
      messages: [{ role: "user", content: prompt }],
    });
    const textBlock = msg.content.find((b) => b.type === "text");
    const raw = textBlock && "text" in textBlock ? textBlock.text : "";
    const at = raw.indexOf(MARKER);
    const jsonPart = at >= 0 ? raw.slice(0, at) : raw;
    parsed = extractJson(jsonPart);
    if (full) {
      cvText = at >= 0 ? raw.slice(at + MARKER.length).trim() : "";
      if (!cvText) throw new Error("No CV generated");
    }
    if (!parsed?.blueprint || typeof parsed.profile !== "string") {
      throw new Error("Malformed builder response");
    }

    const allTips: string[] = Array.isArray(parsed.tips)
      ? parsed.tips.filter((t) => typeof t === "string")
      : [];
    const tips = full ? allTips : allTips.slice(-FREE_TIPS);

    logFeedback({ tool: "cv_build", email, country, field, stage, full });

    return NextResponse.json({
      blueprint: {
        pages: Number(parsed.blueprint.pages) || 1,
        sections: Array.isArray(parsed.blueprint.sections)
          ? parsed.blueprint.sections.slice(0, 12)
          : [],
        conventions: Array.isArray(parsed.blueprint.conventions)
          ? parsed.blueprint.conventions.slice(0, 5)
          : [],
      },
      profile: parsed.profile,
      tips,
      lockedTipCount: full ? 0 : Math.max(0, allTips.length - tips.length),
      cv: full ? cvText : null,
      locked: !full,
      iterationsLeft,
      iterationsTotal: CV_BUILD_ITERATIONS,
    });
  } catch (err) {
    console.error(err);
    // One refund boundary for everything after the spend: an API error, an
    // empty or malformed response, a parse failure.
    if (paidSpent) await refundIteration(paidSpent, "cv_build");
    if (freeSpent) await refundUsage(freeSpent, "cv_build");
    return NextResponse.json(
      { error: "Something went wrong building your CV. Please try again — this run wasn't counted." },
      { status: 500 }
    );
  }
}
