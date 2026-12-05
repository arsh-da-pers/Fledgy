// Ask for a sign-in link. Always answers the same way, whether or not the
// email has a Journey, so this can't be used to find out who uses Fledgy.

import { NextRequest, NextResponse } from "next/server";
import { isValidEmail } from "@/lib/usage";
import { claimMailSlot, createMagicToken, getProfile, getQuizSnapshot } from "@/lib/journey";
import { sendJourneyLink } from "@/lib/journeyMail";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();
    if (typeof email !== "string" || !isValidEmail(email)) {
      return NextResponse.json({ error: "Please enter a valid email." }, { status: 400 });
    }

    // Mail only addresses that have a Journey or recent quiz results (which
    // the link turns into a Journey), and at most once per cooldown.
    const known = (await getProfile(email)) || (await getQuizSnapshot(email));
    if (known && (await claimMailSlot(email))) {
      const t = await createMagicToken(email);
      const link = `${req.nextUrl.origin}/journey/verify?t=${encodeURIComponent(t)}`;
      await sendJourneyLink(email, link, "signin");
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[fledgy:journey] signin failed", err);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
