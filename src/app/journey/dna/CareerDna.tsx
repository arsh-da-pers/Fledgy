"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Mark from "@/components/Mark";
import Paywall from "@/components/Paywall";
import { TRAIT_LABELS, type Trait } from "@/lib/personalityItems";
import {
  MAX_DIRECTIONS,
  MAX_DIRECTION_LENGTH,
  isJourneyType,
  journeyTypeInfo,
  workStyle,
  type Career,
  type Direction,
  type JourneyType,
  JOURNEY_RESULT_KEY,
} from "@/lib/journeyShared";

type Dna = {
  type: JourneyType;
  audience: string;
  traits: Record<Trait, number>;
  aptitude: { overall: number; byCategory: Record<string, number> };
  archetype?: { name: string; tagline: string } | null;
  summary: string;
  careers: Career[];
  locked: boolean;
  lockedCareerCount: number;
};

type Me =
  | { signedIn: false }
  | {
      signedIn: true;
      email: string;
      profile: (Dna & { directions: Direction[]; email: string }) | null;
    };

type Mode =
  | { kind: "loading" }
  | { kind: "empty"; signedIn: boolean }
  | { kind: "fresh"; email: string; dna: Dna; signedInAs: string | null }
  | { kind: "saved"; email: string; dna: Dna };

export default function CareerDna() {
  const [mode, setMode] = useState<Mode>({ kind: "loading" });
  const [selected, setSelected] = useState<string[]>([]);
  const [own, setOwn] = useState("");
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<
    | null
    | { kind: "saved" }
    | { kind: "pending"; email: string }
    | { kind: "error"; message: string }
  >(null);

  useEffect(() => {
    let live = true;

    let fresh: { type: JourneyType; email: string; result: Dna } | null = null;
    try {
      const raw = window.localStorage.getItem(JOURNEY_RESULT_KEY);
      const parsed = raw ? JSON.parse(raw) : null;
      if (parsed && isJourneyType(parsed.type) && parsed.email && parsed.result?.traits) {
        fresh = parsed;
      }
    } catch {
      // ignore
    }

    fetch("/api/journey/me")
      .then((r) => r.json() as Promise<Me>)
      .catch(() => ({ signedIn: false }) as Me)
      .then((me) => {
        if (!live) return;
        const signedInAs = me.signedIn ? me.email : null;

        if (fresh) {
          setMode({
            kind: "fresh",
            email: fresh.email,
            signedInAs,
            dna: {
              ...fresh.result,
              type: fresh.type,
              locked: Boolean(fresh.result.locked),
              lockedCareerCount: fresh.result.lockedCareerCount ?? 0,
            },
          });
          // A buyer who paid on another visit should see every match.
          if (fresh.result.locked) revealIfPaid(fresh.email);
          return;
        }

        if (me.signedIn && me.profile) {
          setMode({ kind: "saved", email: me.email, dna: me.profile });
          setSelected(me.profile.directions.map((d) => d.title));
          return;
        }

        setMode({ kind: "empty", signedIn: me.signedIn });
      });

    return () => {
      live = false;
    };
  }, []);

  async function revealIfPaid(email: string) {
    try {
      const res = await fetch("/api/entitlement", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, product: "careers", includeReport: true }),
      });
      const data = await res.json();
      if (!data.entitled || !Array.isArray(data.report?.careers)) return;
      setMode((m) =>
        m.kind === "fresh"
          ? {
              ...m,
              dna: { ...m.dna, careers: data.report.careers, locked: false, lockedCareerCount: 0 },
            }
          : m
      );
    } catch {
      // The paywall simply stays up.
    }
  }

  const dna = mode.kind === "fresh" || mode.kind === "saved" ? mode.dna : null;
  const stars = useMemo(() => (dna ? workStyle(dna.traits) : []), [dna]);

  function toggle(title: string) {
    setStatus(null);
    setSelected((prev) =>
      prev.includes(title)
        ? prev.filter((t) => t !== title)
        : prev.length >= MAX_DIRECTIONS
        ? prev
        : [...prev, title]
    );
  }

  function addOwn() {
    const t = own.replace(/\s+/g, " ").trim().slice(0, MAX_DIRECTION_LENGTH);
    if (!t) return;
    if (!selected.some((s) => s.toLowerCase() === t.toLowerCase())) toggle(t);
    setOwn("");
  }

  async function save() {
    if (mode.kind !== "fresh" && mode.kind !== "saved") return;
    setSaving(true);
    setStatus(null);
    try {
      const res = await fetch("/api/journey/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: mode.email,
          type: mode.dna.type,
          directions: selected,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setStatus(data.saved ? { kind: "saved" } : { kind: "pending", email: mode.email });
    } catch (err) {
      setStatus({
        kind: "error",
        message: err instanceof Error ? err.message : "Something went wrong.",
      });
    } finally {
      setSaving(false);
    }
  }

  async function signOut() {
    await fetch("/api/journey/signout", { method: "POST" }).catch(() => {});
    try {
      window.localStorage.removeItem(JOURNEY_RESULT_KEY);
    } catch {
      // ignore
    }
    window.location.href = "/journey";
  }

  if (mode.kind === "loading") {
    return (
      <Shell>
        <p className="mt-8 text-sm text-ink-muted">Loading your Career DNA…</p>
      </Shell>
    );
  }

  if (mode.kind === "empty" || !dna) {
    return (
      <Shell>
        <h1 className="mt-3 text-3xl font-semibold text-ink">Your Career DNA</h1>
        <p className="mt-3 text-ink-muted">
          {mode.kind === "empty" && mode.signedIn
            ? "You're signed in, but you haven't saved a Journey yet."
            : "Nothing here yet. Take the quiz to get your Career DNA. Already took it, or saved a Journey before? Sign in with the same email and we'll bring your results back."}
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/journey/start"
            className="flex flex-1 items-center justify-center rounded-xl bg-brand-teal px-6 py-3.5 text-sm font-semibold text-white hover:bg-brand-teal-dark"
          >
            Start my Journey →
          </Link>
          <Link
            href="/journey"
            className="flex flex-1 items-center justify-center rounded-xl border border-brand-teal px-6 py-3.5 text-sm font-semibold text-brand-teal hover:bg-brand-teal-tint"
          >
            Sign in
          </Link>
        </div>
      </Shell>
    );
  }

  const info = journeyTypeInfo(dna.type);
  const savedMode = mode.kind === "saved";
  const signedInHere =
    mode.kind === "saved" || (mode.kind === "fresh" && mode.signedInAs !== null);

  return (
    <Shell>
      <div className="mt-1 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-faint">
        <span>
          {savedMode ? `Signed in as ${mode.email}` : `${info.label} · results for ${mode.email}`}
        </span>
        <span className="flex gap-3">
          <Link href={`/journey/quiz?type=${dna.type}`} className="hover:text-brand-teal">
            Retake the quiz
          </Link>
          {signedInHere && (
            <button type="button" onClick={signOut} className="hover:text-brand-teal">
              Sign out
            </button>
          )}
        </span>
      </div>

      {/* Archetype */}
      <div className="mt-4 rounded-2xl bg-brand-teal p-6 text-white shadow-sm">
        <p className="text-xs font-bold tracking-widest opacity-80">YOUR CAREER TYPE</p>
        <h1 className="mt-1 text-3xl font-semibold">
          {dna.archetype?.name ?? "Your Career DNA"}
        </h1>
        {dna.archetype?.tagline && (
          <p className="mt-2 text-sm opacity-90">{dna.archetype.tagline}</p>
        )}
      </div>

      {dna.summary && <p className="mt-5 text-ink-muted">{dna.summary}</p>}

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <section className="rounded-2xl border border-line bg-white p-5 shadow-sm">
          <h2 className="text-sm font-semibold text-ink">How you&apos;re built</h2>
          <div className="mt-3 space-y-2.5">
            {(Object.keys(dna.traits) as Trait[]).map((t) => (
              <div key={t}>
                <div className="flex justify-between text-xs text-ink-muted">
                  <span>{TRAIT_LABELS[t]}</span>
                  <span>{dna.traits[t]}</span>
                </div>
                <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-line">
                  <div
                    className="h-full rounded-full bg-brand-teal"
                    style={{ width: `${dna.traits[t]}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <hr className="my-4 border-line" />
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-muted">
            <span>
              Aptitude <b className="text-sm text-ink">{dna.aptitude.overall}</b>
            </span>
            <span>
              Verbal <b className="text-sm text-ink">{dna.aptitude.byCategory.verbal}</b>
            </span>
            <span>
              Logical <b className="text-sm text-ink">{dna.aptitude.byCategory.logical}</b>
            </span>
            <span>
              Numerical <b className="text-sm text-ink">{dna.aptitude.byCategory.numerical}</b>
            </span>
          </div>
        </section>

        <section className="rounded-2xl border border-line bg-white p-5 shadow-sm">
          <h2 className="text-sm font-semibold text-ink">How you like to work</h2>
          <p className="mt-1 text-xs text-ink-faint">
            Worked out from your personality scores, not another quiz.
          </p>
          <ul className="mt-3 space-y-3">
            {stars.map((r) => (
              <li key={r.label}>
                <div className="flex items-center justify-between text-sm text-ink">
                  <span>{r.label}</span>
                  <span
                    aria-label={`${r.stars} out of 5`}
                    className="tracking-[2px] text-brand-orange"
                  >
                    {"★".repeat(r.stars)}
                    <span className="text-line">{"★".repeat(5 - r.stars)}</span>
                  </span>
                </div>
                <p className="text-[11px] text-ink-faint">From {r.from.toLowerCase()}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Careers */}
      <section className="mt-8">
        <div className="flex items-baseline justify-between">
          <h2 className="text-lg font-semibold text-ink">Worth exploring, not a verdict</h2>
          <span className="rounded-full bg-brand-teal-tint px-2.5 py-1 text-[10px] font-bold tracking-widest text-brand-teal">
            {dna.locked
              ? `${dna.careers.length} OF ${dna.careers.length + dna.lockedCareerCount} FREE`
              : "UNLOCKED"}
          </span>
        </div>
        <p className="mt-1 text-sm text-ink-muted">
          These are hypotheses, ranked by how well they fit your scores and your
          background. Tap one to add it to your Journey.
        </p>

        <div className="mt-3 space-y-3">
          {dna.careers.map((c, i) => {
            const on = selected.includes(c.title);
            return (
              <div
                key={c.title}
                className={`rounded-xl border bg-white p-4 ${on ? "border-brand-teal shadow-sm" : "border-line"}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="text-sm font-semibold text-ink">
                    {dna.locked ? c.title : `${i + 1}. ${c.title}`}
                  </p>
                  <button
                    type="button"
                    onClick={() => toggle(c.title)}
                    disabled={!on && selected.length >= MAX_DIRECTIONS}
                    aria-pressed={on}
                    className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition disabled:opacity-40 ${
                      on
                        ? "bg-brand-teal text-white"
                        : "border border-brand-teal text-brand-teal hover:bg-brand-teal-tint"
                    }`}
                  >
                    {on ? "✓ In my Journey" : "Add to my Journey"}
                  </button>
                </div>
                <p className="mt-1 text-sm text-ink-muted">{c.why}</p>
              </div>
            );
          })}
        </div>

        {dna.locked && dna.lockedCareerCount > 0 && (
          <div className="mt-4">
            <Paywall
              product="careers"
              bundle="cv_careers"
              email={mode.email}
              heading={`${dna.lockedCareerCount} more, including your strongest match`}
              subheading="The one above is your lowest-ranked good option. We show it free so you can judge the quality before paying. The ones held back sit above it, with why each fits you and the action plan."
            />
          </div>
        )}
      </section>

      {/* Save */}
      <section className="mt-8 rounded-2xl border border-dashed border-cream-deep bg-cream p-5 sm:p-6">
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="text-lg font-semibold text-ink">Save 1 to 3 directions</h2>
          <span className="text-xs font-semibold text-ink-faint">
            {selected.length} of {MAX_DIRECTIONS}
          </span>
        </div>
        <p className="mt-1 text-sm text-ink-muted">
          Three is the cap, on purpose. People who save eight haven&apos;t
          chosen, they&apos;ve put off choosing. Add one from above, or one of
          your own.
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {selected.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => toggle(t)}
              className="rounded-full bg-brand-teal px-3 py-1.5 text-xs font-semibold text-white"
              aria-label={`Remove ${t}`}
            >
              {t} ×
            </button>
          ))}
          {Array.from({ length: MAX_DIRECTIONS - selected.length }).map((_, i) => (
            <span
              key={i}
              className="rounded-full border border-dashed border-cream-deep px-3 py-1.5 text-xs text-ink-faint"
            >
              empty slot
            </span>
          ))}
        </div>

        {selected.length < MAX_DIRECTIONS && (
          <div className="mt-3 flex gap-2">
            <input
              value={own}
              onChange={(e) => setOwn(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addOwn();
                }
              }}
              maxLength={MAX_DIRECTION_LENGTH}
              placeholder="Add your own (e.g. UX Researcher)"
              className="flex-1 rounded-lg border border-line bg-white px-3 py-2.5 text-sm text-ink placeholder-ink-faint focus:border-brand-teal focus:outline-none"
            />
            <button
              type="button"
              onClick={addOwn}
              className="rounded-lg border border-brand-teal px-4 py-2.5 text-sm font-semibold text-brand-teal hover:bg-brand-teal-tint"
            >
              Add
            </button>
          </div>
        )}

        <button
          type="button"
          onClick={save}
          disabled={saving || selected.length < 1}
          className="mt-5 w-full rounded-xl bg-brand-orange px-4 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-orange-dark disabled:opacity-40"
        >
          {saving ? "Saving…" : savedMode ? "Update my Journey" : "Save my Journey"}
        </button>

        {!signedInHere && (
          <p className="mt-2 text-xs text-ink-faint">
            We&apos;ll email {mode.email} a one-time link. Tap it to save, and
            you can pick up from here any time. No password.
          </p>
        )}

        {status?.kind === "saved" && (
          <p className="mt-3 rounded-lg bg-brand-teal-tint px-3.5 py-2.5 text-sm font-semibold text-brand-teal">
            Saved. Your Journey is waiting for you next time.
          </p>
        )}
        {status?.kind === "pending" && (
          <p className="mt-3 rounded-lg bg-brand-teal-tint px-3.5 py-2.5 text-sm text-brand-teal">
            <b>Check your inbox.</b> We sent a link to {status.email}. Tap it
            within 30 minutes to save your Journey and sign in.
          </p>
        )}
        {status?.kind === "error" && (
          <p className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
            {status.message}
          </p>
        )}
      </section>

      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        <Link
          href="/cv"
          className="rounded-lg border border-brand-teal px-4 py-3 text-center text-sm font-semibold text-brand-teal hover:bg-brand-teal-tint"
        >
          Now score my CV →
        </Link>
        <Link
          href="/cv-builder"
          className="rounded-lg border border-brand-teal px-4 py-3 text-center text-sm font-semibold text-brand-teal hover:bg-brand-teal-tint sm:col-span-2 sm:order-first"
        >
          No CV yet? Build my first one →
        </Link>
        <Link
          href="/essay"
          className="rounded-lg border border-brand-orange-tint px-4 py-3 text-center text-sm font-semibold text-brand-orange hover:bg-brand-orange-tint"
        >
          Now score my essay →
        </Link>
      </div>

      <p className="mt-6 text-xs text-ink-faint">
        This is guidance, not a verdict. Personality items adapted from the
        public-domain IPIP Mini-IPIP scales (Donnellan et al., 2006).
      </p>
    </Shell>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <main className="flex flex-1 flex-col items-center bg-page">
      <div className="w-full max-w-2xl px-5 py-10 sm:px-6 sm:py-12">
        <div className="flex items-start justify-between">
          <span className="inline-block rounded-full bg-cream px-2.5 py-1 text-xs font-bold tracking-widest text-brand-teal">
            YOUR JOURNEY · STEP 3 OF 3 · CAREER DNA
          </span>
          <Mark size={40} opacity={0.85} />
        </div>
        {children}
      </div>
    </main>
  );
}
