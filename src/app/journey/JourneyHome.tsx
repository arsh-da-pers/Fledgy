"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Mark from "@/components/Mark";

// /journey: signed in with a saved Journey, go straight to it. Otherwise,
// ask for a sign-in link. No passwords anywhere.
export default function JourneyHome() {
  const router = useRouter();
  const [checking, setChecking] = useState(true);
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("fledgy_email");
      if (saved) setEmail(saved);
    } catch {
      // ignore
    }
    fetch("/api/journey/me")
      .then((r) => r.json())
      .then((me) => {
        if (me.signedIn && me.profile) router.replace("/journey/dna");
        else setChecking(false);
      })
      .catch(() => setChecking(false));
  }, [router]);

  async function requestLink(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/journey/signin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="flex flex-1 flex-col items-center bg-page">
      <div className="w-full max-w-md px-5 py-12 sm:px-6 sm:py-16">
        <Mark size={44} opacity={0.9} />
        <h1 className="mt-4 text-3xl font-semibold text-ink">Pick up where you left off</h1>
        <p className="mt-2 text-ink-muted">
          Enter the email you took the quiz or saved your Journey with.
          We&apos;ll send a one-time sign-in link. No password.
        </p>

        {checking ? (
          <p className="mt-8 text-sm text-ink-muted">Checking…</p>
        ) : sent ? (
          <p className="mt-8 rounded-lg bg-brand-teal-tint px-4 py-3 text-sm text-brand-teal">
            <b>Check your inbox.</b> If {email} has quiz results or a saved
            Journey, a sign-in link is on its way. It works once and expires in 30 minutes.
          </p>
        ) : (
          <form onSubmit={requestLink} className="mt-8 space-y-3">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-lg border border-line bg-white px-4 py-3 text-sm text-ink placeholder-ink-faint focus:border-brand-teal focus:outline-none"
            />
            <button
              type="submit"
              disabled={busy || email.trim().length < 4}
              className="w-full rounded-xl bg-brand-teal px-4 py-3.5 text-sm font-semibold text-white hover:bg-brand-teal-dark disabled:opacity-40"
            >
              {busy ? "Sending…" : "Email me a sign-in link"}
            </button>
            {error && (
              <p className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
                {error}
              </p>
            )}
          </form>
        )}

        <p className="mt-8 text-sm text-ink-muted">
          New here?{" "}
          <Link href="/journey/start" className="font-semibold text-brand-teal hover:underline">
            Start your Journey
          </Link>
          . You only need an email when there&apos;s something worth saving.
        </p>
      </div>
    </main>
  );
}
