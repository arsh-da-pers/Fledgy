// The signed-in person's Journey, or { signedIn: false }.

import { NextRequest, NextResponse } from "next/server";
import { SESSION_COOKIE, emailForSession, getProfile, profileView } from "@/lib/journey";
import { hasProduct } from "@/lib/entitlements";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const email = await emailForSession(req.cookies.get(SESSION_COOKIE)?.value);
  if (!email) return NextResponse.json({ signedIn: false });

  const profile = await getProfile(email);
  if (!profile) return NextResponse.json({ signedIn: true, email, profile: null });

  // hasProduct already honours PAYWALLS_ENABLED (off = everyone entitled).
  const entitled = await hasProduct(email, "careers");
  return NextResponse.json({ signedIn: true, email, profile: profileView(profile, entitled) });
}
