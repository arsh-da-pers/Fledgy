// Save the Journey: situation, the quiz's scores and ranked careers, and 1–3
// chosen directions.
//
// Signed in as this email: written straight away.
// Not signed in: parked as a draft and a link is emailed. Following it saves
// the draft and signs them in. A typed email alone never overwrites a Journey.

import { NextRequest, NextResponse } from "next/server";
import { isValidEmail, normaliseEmail } from "@/lib/usage";
import {
  SESSION_COOKIE,
  buildProfile,
  claimMailSlot,
  createMagicToken,
  emailForSession,
  getProfile,
  getQuizSnapshot,
  saveDraft,
  saveProfile,
  withDirections,
} from "@/lib/journey";
import { sendJourneyLink } from "@/lib/journeyMail";
import {
  MAX_DIRECTIONS,
  MAX_DIRECTION_LENGTH,
  isJourneyType,
  type Direction,
} from "@/lib/journeyShared";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function cleanDirections(
  raw: unknown,
  careers: { title: string }[],
  previous: Direction[]
): Direction[] | null {
  if (!Array.isArray(raw)) return null;
  const now = new Date().toISOString();
  const seen = new Set<string>();
  const out: Direction[] = [];
  for (const item of raw) {
    const title = String(
      typeof item === "object" && item !== null ? (item as { title?: unknown }).title ?? "" : item
    )
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, MAX_DIRECTION_LENGTH);
    if (!title) continue;
    const k = title.toLowerCase();
    if (seen.has(k)) continue;
    seen.add(k);
    const kept = previous.find((d) => d.title.toLowerCase() === k);
    out.push({
      title,
      source: careers.some((c) => c.title.toLowerCase() === k) ? "match" : "own",
      savedAt: kept?.savedAt ?? now,
    });
  }
  // The cap is enforced here, not just in the UI.
  if (out.length < 1 || out.length > MAX_DIRECTIONS) return null;
  return out;
}

export async function POST(req: NextRequest) {
  try {
    const { email, type, directions } = await req.json();

    const sessionEmail = await emailForSession(req.cookies.get(SESSION_COOKIE)?.value);
    const target: string | null =
      typeof email === "string" && isValidEmail(email) ? email : sessionEmail;

    if (!target) {
      return NextResponse.json({ error: "Please enter a valid email." }, { status: 400 });
    }

    const signedIn = sessionEmail !== null && sessionEmail === normaliseEmail(target);
    const existing = await getProfile(target);

    // Signed in and only changing directions: no quiz snapshot needed.
    const snap = await getQuizSnapshot(target);
    if (!snap && !(signedIn && existing)) {
      return NextResponse.json(
        { error: "We couldn't find your quiz results for that email. Take the quiz first, then save." },
        { status: 404 }
      );
    }

    const careers = snap?.careers ?? existing?.careers ?? [];
    const dirs = cleanDirections(directions, careers, existing?.directions ?? []);
    if (!dirs) {
      return NextResponse.json(
        { error: `Pick between 1 and ${MAX_DIRECTIONS} directions to save.` },
        { status: 400 }
      );
    }

    const journeyType = isJourneyType(type) ? type : existing?.type;
    if (!journeyType) {
      return NextResponse.json({ error: "Please choose where you are right now." }, { status: 400 });
    }

    // A newer quiz run than the saved one replaces the scores; otherwise the
    // saved profile is kept and only the directions move.
    const profile =
      existing && (!snap || snap.takenAt <= existing.quizTakenAt)
        ? { ...withDirections(existing, dirs), type: journeyType }
        : buildProfile(target, journeyType, snap!, dirs, existing);

    if (signedIn) {
      await saveProfile(profile);
      return NextResponse.json({ saved: true });
    }

    await saveDraft(profile);
    if (!(await claimMailSlot(target))) {
      // A link went out moments ago. It will save this latest draft too.
      return NextResponse.json({ pending: true, resent: false });
    }
    const t = await createMagicToken(target);
    const link = `${req.nextUrl.origin}/journey/verify?t=${encodeURIComponent(t)}`;
    const sent = await sendJourneyLink(target, link, "save");
    if (!sent) {
      return NextResponse.json(
        { error: "We couldn't send the email just now. Please try again in a few minutes." },
        { status: 503 }
      );
    }
    return NextResponse.json({ pending: true, resent: true });
  } catch (err) {
    console.error("[fledgy:journey] save failed", err);
    return NextResponse.json(
      { error: "Something went wrong saving your Journey. Please try again." },
      { status: 500 }
    );
  }
}
