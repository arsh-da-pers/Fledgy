// The Journey's shared vocabulary: the five situations, how they map onto
// the careers quiz's three audiences, and the "how you like to work" stars.
//
// Pure data and pure functions only. No KV and no server imports, so client
// components can use this file safely.

import type { Trait } from "@/lib/personalityItems";

export type Audience = "student" | "switcher" | "advancer";

export type JourneyType =
  | "student"
  | "explorer"
  | "applicant"
  | "jobseeker"
  | "switcher";

export type JourneyTypeInfo = {
  id: JourneyType;
  label: string;
  /** What this person would say about themselves. */
  quote: string;
  /** Which existing careers-quiz audience it runs as. */
  audience: Audience;
  /** A line of crawlable copy for the /journey/start card. */
  blurb: string;
};

// The five-way choice drives copy and routing. The quiz underneath only knows
// three audiences, and it keeps those three: each situation maps onto one.
export const JOURNEY_TYPES: JourneyTypeInfo[] = [
  {
    id: "student",
    label: "Student",
    quote: "I don't know what to study.",
    audience: "student",
    blurb:
      "Still at school and choosing subjects or a degree. We match careers to how you think, then work back to what's worth studying.",
  },
  {
    id: "explorer",
    label: "Career Explorer",
    quote: "I don't know what career suits me.",
    audience: "switcher",
    blurb:
      "You're working, or recently graduated, and none of it quite fits yet. Find the directions your personality and aptitude point to.",
  },
  {
    id: "applicant",
    label: "University Applicant",
    quote: "I want to study abroad.",
    audience: "student",
    blurb:
      "Applying to universities, at home or abroad. Know where you're heading first, and your personal statement gets easier to write.",
  },
  {
    id: "jobseeker",
    label: "Job Seeker",
    quote: "I know what I want. Help me get hired.",
    audience: "advancer",
    blurb:
      "You know your field and want the next role in it. See which moves suit your strengths, and which ones would feel like homework.",
  },
  {
    id: "switcher",
    label: "Career Switcher",
    quote: "I want to change careers.",
    audience: "switcher",
    blurb:
      "Ready to leave your field. Find the realistic moves that build on what you already have, instead of starting from zero.",
  },
];

export function isJourneyType(v: unknown): v is JourneyType {
  return typeof v === "string" && JOURNEY_TYPES.some((t) => t.id === v);
}

/** The situation to assume when only the quiz audience is known (e.g. someone
 *  who took the quiz but never saved a Journey, then signs in). */
export function defaultTypeFor(audience: Audience): JourneyType {
  return audience === "advancer" ? "jobseeker" : audience === "switcher" ? "switcher" : "student";
}

export function journeyTypeInfo(id: JourneyType): JourneyTypeInfo {
  return JOURNEY_TYPES.find((t) => t.id === id) ?? JOURNEY_TYPES[0];
}

/** localStorage key: the quiz hands its result to /journey/dna, and it stays
 *  on this device so closing the tab doesn't lose it. Cleared on sign-in/out. */
export const JOURNEY_RESULT_KEY = "fledgy_journey_result";

/** At most three directions, on purpose: a Flight Plan needs a target. */
export const MAX_DIRECTIONS = 3;
export const MAX_DIRECTION_LENGTH = 80;

export type Direction = {
  title: string;
  /** "match" = one of their ranked careers; "own" = typed in by them. */
  source: "match" | "own";
  savedAt: string;
};

export type Career = { title: string; why: string };

// ---------------------------------------------------------------------------
// "How you like to work": derived from the Big Five scores, not another quiz
// and not another model call. Every row says which traits it comes from, so
// the stars can be checked against the bars above them.
// ---------------------------------------------------------------------------

export type WorkStyleRow = {
  label: string;
  stars: number; // 1–5
  from: string;
};

function toStars(score: number): number {
  return Math.max(1, Math.min(5, Math.round(score / 20)));
}

export function workStyle(traits: Record<Trait, number>): WorkStyleRow[] {
  const o = traits.openness ?? 50;
  const c = traits.conscientiousness ?? 50;
  const e = traits.extraversion ?? 50;
  const a = traits.agreeableness ?? 50;
  const steadiness = 100 - (traits.neuroticism ?? 50);

  return [
    {
      label: "Autonomy",
      stars: toStars((o + steadiness) / 2),
      from: "Openness and emotional steadiness",
    },
    {
      label: "People interaction",
      stars: toStars(0.6 * e + 0.4 * a),
      from: "Extraversion and agreeableness",
    },
    {
      label: "Creativity",
      stars: toStars(o),
      from: "Openness and imagination",
    },
    {
      label: "Structure",
      stars: toStars(c),
      from: "Conscientiousness",
    },
  ];
}
