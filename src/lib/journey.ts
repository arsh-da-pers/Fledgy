// The Journey's server side: the quiz snapshot, the saved profile, and
// passwordless sign-in.
//
// KEY SHAPES (all under the normalised email, so one inbox = one Journey):
//   fledgy:quiz:<email>              last careers-quiz run, kept 30 days
//   fledgy:journey:<email>           the saved Journey profile, kept indefinitely
//   fledgy:journey:draft:<email>     a profile waiting for its email link, 24h
//   fledgy:journey:magic:<token>     one-time sign-in token -> email, 30 min
//   fledgy:journey:session:<id>      signed-in session -> email, 30 days
//   fledgy:journey:mailcd:<email>    one sign-in email per address per 2 min
//
// None of these match the patterns leads.ts scans (fledgy:usage:*,
// fledgy:tools:*, fledgy:leadseen:*, fledgy:lead:*), so the leads dashboard
// is unaffected. See the note on key shapes in leads.ts before changing one.
//
// THE OWNERSHIP RULE: no one writes to a saved Journey on an email they typed.
// A profile is written only with a session for that email, or by following
// the link sent to that inbox. The quiz itself still takes any email, as it
// always has, but that only writes the snapshot, never the profile.

import { randomBytes } from "crypto";
import { kv } from "@vercel/kv";
import { normaliseEmail } from "@/lib/usage";
import type { Trait } from "@/lib/personalityItems";
import { defaultTypeFor, type Audience, type Career, type Direction, type JourneyType } from "@/lib/journeyShared";

export type Aptitude = { overall: number; byCategory: Record<string, number> };

/** What /api/careers keeps from each run. Before this, the scores were
 *  discarded once the results page had rendered. */
export type QuizSnapshot = {
  audience: Audience;
  context: Record<string, string>;
  traits: Record<Trait, number>;
  aptitude: Aptitude;
  archetype: { name: string; tagline: string } | null;
  summary: string;
  /** Ranked best-fit first. Never sent whole to a buyer who hasn't paid. */
  careers: Career[];
  takenAt: string;
};

export type JourneyProfile = {
  version: 1;
  email: string;
  type: JourneyType;
  audience: Audience;
  context: Record<string, string>;
  traits: Record<Trait, number>;
  aptitude: Aptitude;
  archetype: { name: string; tagline: string } | null;
  summary: string;
  careers: Career[];
  directions: Direction[];
  quizTakenAt: string;
  createdAt: string;
  updatedAt: string;
};

const DAY = 60 * 60 * 24;
const SNAPSHOT_TTL = 30 * DAY;
const DRAFT_TTL = DAY;
const MAGIC_TTL = 30 * 60;
const SESSION_TTL = 30 * DAY;
const MAIL_COOLDOWN = 120;

export const SESSION_COOKIE = "fledgy_journey";
export const SESSION_MAX_AGE = SESSION_TTL;

const quizKey = (email: string) => `fledgy:quiz:${normaliseEmail(email)}`;
const profileKey = (email: string) => `fledgy:journey:${normaliseEmail(email)}`;
const draftKey = (email: string) => `fledgy:journey:draft:${normaliseEmail(email)}`;
const magicKey = (token: string) => `fledgy:journey:magic:${token}`;
const sessionKey = (id: string) => `fledgy:journey:session:${id}`;
const cooldownKey = (email: string) => `fledgy:journey:mailcd:${normaliseEmail(email)}`;

function token(): string {
  return randomBytes(32).toString("base64url");
}

// Tokens are base64url of 32 bytes. Anything else is rejected before KV sees it.
function looksLikeToken(t: unknown): t is string {
  return typeof t === "string" && /^[A-Za-z0-9_-]{40,64}$/.test(t);
}

// ---------------------------------------------------------------------------
// Snapshot: written by /api/careers on every run. Best-effort. A KV failure
// here must never fail a quiz someone is waiting on.
// ---------------------------------------------------------------------------

export async function saveQuizSnapshot(email: string, snap: QuizSnapshot) {
  try {
    await kv.set(quizKey(email), snap, { ex: SNAPSHOT_TTL });
  } catch (err) {
    console.error("[fledgy:journey] snapshot save failed", err);
  }
}

export async function getQuizSnapshot(email: string): Promise<QuizSnapshot | null> {
  try {
    return (await kv.get<QuizSnapshot>(quizKey(email))) ?? null;
  } catch (err) {
    console.error("[fledgy:journey] snapshot read failed", err);
    return null;
  }
}

// ---------------------------------------------------------------------------
// Profile
// ---------------------------------------------------------------------------

export async function getProfile(email: string): Promise<JourneyProfile | null> {
  try {
    return (await kv.get<JourneyProfile>(profileKey(email))) ?? null;
  } catch (err) {
    console.error("[fledgy:journey] profile read failed", err);
    return null;
  }
}

export async function saveProfile(profile: JourneyProfile) {
  await kv.set(profileKey(profile.email), profile);
}

export function buildProfile(
  email: string,
  type: JourneyType,
  snap: QuizSnapshot,
  directions: Direction[],
  existing: JourneyProfile | null
): JourneyProfile {
  const now = new Date().toISOString();
  return {
    version: 1,
    email: normaliseEmail(email),
    type,
    audience: snap.audience,
    context: snap.context,
    traits: snap.traits,
    aptitude: snap.aptitude,
    archetype: snap.archetype,
    summary: snap.summary,
    careers: snap.careers,
    directions,
    quizTakenAt: snap.takenAt,
    createdAt: existing?.createdAt ?? now,
    updatedAt: now,
  };
}

/** A copy of the profile as it was, with only the directions changed. */
export function withDirections(p: JourneyProfile, directions: Direction[]): JourneyProfile {
  return { ...p, directions, updatedAt: new Date().toISOString() };
}

export async function saveDraft(profile: JourneyProfile) {
  await kv.set(draftKey(profile.email), profile, { ex: DRAFT_TTL });
}

// ---------------------------------------------------------------------------
// Magic links
// ---------------------------------------------------------------------------

/**
 * Claims the per-address email cooldown. Without it, the sign-in endpoint
 * (public and unauthenticated) could be used to email-bomb a third party
 * from fledgy.guide. Fails open on a KV error, like the other caps.
 */
export async function claimMailSlot(email: string): Promise<boolean> {
  try {
    const ok = await kv.set(cooldownKey(email), 1, { nx: true, ex: MAIL_COOLDOWN });
    return ok === "OK";
  } catch (err) {
    console.error("[fledgy:journey] cooldown check failed", err);
    return true;
  }
}

export async function createMagicToken(email: string): Promise<string> {
  const t = token();
  await kv.set(magicKey(t), normaliseEmail(email), { ex: MAGIC_TTL });
  return t;
}

/**
 * Spends a sign-in token: one use, then gone. Promotes any waiting draft into
 * the saved profile and opens a session. Returns the session id, or null if
 * the token is unknown or expired.
 */
export async function redeemMagicToken(
  t: unknown
): Promise<{ sessionId: string; email: string } | null> {
  if (!looksLikeToken(t)) return null;
  const email = await kv.get<string>(magicKey(t));
  if (!email) return null;
  await kv.del(magicKey(t));

  const draft = await kv.get<JourneyProfile>(draftKey(email));
  if (draft) {
    const existing = await getProfile(email);
    await saveProfile({ ...draft, createdAt: existing?.createdAt ?? draft.createdAt });
    await kv.del(draftKey(email));
  } else if (!(await getProfile(email))) {
    // Took the quiz, never saved (closed the tab, missed the button). The
    // link proves the inbox, so start their Journey from the quiz snapshot
    // with no directions yet; they choose those once signed in.
    const snap = await getQuizSnapshot(email);
    if (snap) {
      await saveProfile(buildProfile(email, defaultTypeFor(snap.audience), snap, [], null));
    }
  }

  const sessionId = token();
  await kv.set(sessionKey(sessionId), email, { ex: SESSION_TTL });
  return { sessionId, email };
}

// ---------------------------------------------------------------------------
// Sessions
// ---------------------------------------------------------------------------

export async function emailForSession(sessionId: unknown): Promise<string | null> {
  if (!looksLikeToken(sessionId)) return null;
  try {
    return (await kv.get<string>(sessionKey(sessionId))) ?? null;
  } catch (err) {
    console.error("[fledgy:journey] session read failed", err);
    return null;
  }
}

export async function endSession(sessionId: unknown) {
  if (!looksLikeToken(sessionId)) return;
  try {
    await kv.del(sessionKey(sessionId));
  } catch (err) {
    console.error("[fledgy:journey] session delete failed", err);
  }
}

// ---------------------------------------------------------------------------
// What the browser may see
// ---------------------------------------------------------------------------

/**
 * The profile as sent to its owner. The ranked careers follow the house rule
 * from /api/careers: someone who hasn't bought the careers report sees ONE,
 * the lowest-ranked, never the top match. Sliced here, server-side, so the
 * withheld titles can't be read out of the network tab.
 */
export function profileView(p: JourneyProfile, entitled: boolean) {
  const free = p.careers.length > 1 ? p.careers.slice(-1) : [];
  return {
    email: p.email,
    type: p.type,
    audience: p.audience,
    traits: p.traits,
    aptitude: p.aptitude,
    archetype: p.archetype,
    summary: p.summary,
    careers: entitled ? p.careers : free,
    locked: !entitled,
    lockedCareerCount: entitled ? 0 : Math.max(0, p.careers.length - free.length),
    totalCareerCount: p.careers.length,
    directions: p.directions,
    quizTakenAt: p.quizTakenAt,
    updatedAt: p.updatedAt,
  };
}

export type ProfileView = ReturnType<typeof profileView>;
