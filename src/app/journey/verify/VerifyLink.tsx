"use client";

import { useState } from "react";
import Link from "next/link";
import Mark from "@/components/Mark";

// A button, not an automatic sign-in: mail scanners open every link in an
// email, and only a person clicks a button. See journeyMail.ts.
export default function VerifyLink({ token }: { token: string }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function confirm() {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/journey/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ t: token }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      try {
        // The saved profile is now the source of truth, not this tab's copy.
        window.sessionStorage.removeItem("fledgy_journey_result");
      } catch {
        // ignore
      }
      window.location.href = "/journey/dna";
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setBusy(false);
    }
  }

  return (
    <main className="flex flex-1 flex-col items-center bg-page">
      <div className="w-full max-w-md px-5 py-12 sm:px-6 sm:py-16">
        <Mark size={44} opacity={0.9} />
        <h1 className="mt-4 text-3xl font-semibold text-ink">One tap and you&apos;re in</h1>
        <p className="mt-2 text-ink-muted">
          Confirm to save your Journey and sign in on this device.
        </p>

        {token ? (
          <button
            type="button"
            onClick={confirm}
            disabled={busy}
            className="mt-8 w-full rounded-xl bg-brand-teal px-4 py-3.5 text-sm font-semibold text-white hover:bg-brand-teal-dark disabled:opacity-40"
          >
            {busy ? "Signing you in…" : "Continue to my Journey →"}
          </button>
        ) : (
          <p className="mt-8 text-sm text-ink-muted">This link is missing its code.</p>
        )}

        {error && (
          <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
            {error}{" "}
            <Link href="/journey" className="font-semibold underline">
              Get a new link
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}
