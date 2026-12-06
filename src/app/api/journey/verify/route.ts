// Spend a sign-in token (POST only: see journeyMail.ts on mail scanners).
// Saves any waiting draft and sets the session cookie.

import { NextRequest, NextResponse } from "next/server";
import { SESSION_COOKIE, SESSION_MAX_AGE, redeemMagicToken } from "@/lib/journey";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const { t } = await req.json();
    const result = await redeemMagicToken(t);
    if (!result) {
      return NextResponse.json(
        { error: "That link has expired or was already used. Ask for a new one." },
        { status: 400 }
      );
    }
    const res = NextResponse.json({ ok: true });
    res.cookies.set(SESSION_COOKIE, result.sessionId, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: SESSION_MAX_AGE,
    });
    return res;
  } catch (err) {
    console.error("[fledgy:journey] verify failed", err);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
