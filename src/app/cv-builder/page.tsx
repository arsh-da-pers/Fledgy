"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Mark from "@/components/Mark";
import Paywall from "@/components/Paywall";
import NeedHelp from "@/components/NeedHelp";
import AnalysisLoader from "@/components/AnalysisLoader";
import { CV_BUILD_ITERATIONS } from "@/lib/products";
import { STAGES, isStage, HANDOFF_KEY, type Stage } from "@/lib/cvBuilderQuestions";
import { printCv, estimatePages } from "@/lib/cvPdf";
import { fireReferral } from "@/lib/referClient";
import { track } from "@vercel/analytics";

type Result = {
  blueprint: { pages: number; sections: string[]; conventions: string[] };
  profile: string;
  tips: string[];
  lockedTipCount: number;
  cv: string | null;
  locked: boolean;
  iterationsLeft?: number;
};

// Answers are kept in this browser only, so a buyer who goes off to Stripe
// comes back to their answers instead of a blank form.
const DRAFT_KEY = "fledgy_cv_builder";

const inputCls =
  "w-full rounded-lg border border-line bg-white px-4 py-3 text-sm text-ink placeholder-ink-faint focus:border-brand-teal focus:outline-none";

export default function CvBuilderPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [country, setCountry] = useState("");
  const [field, setField] = useState("");
  const [stage, setStage] = useState<Stage | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [loaded, setLoaded] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [paywall, setPaywall] = useState(false);
  const [exhausted, setExhausted] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [entitled, setEntitled] = useState(false);
  const [iterationsLeft, setIterationsLeft] = useState(0);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("fledgy_email");
      if (saved) setEmail(saved);
      const draft = JSON.parse(window.localStorage.getItem(DRAFT_KEY) || "null");
      if (draft) {
        if (typeof draft.name === "string") setName(draft.name);
        if (typeof draft.country === "string") setCountry(draft.country);
        if (typeof draft.field === "string") setField(draft.field);
        if (isStage(draft.stage)) setStage(draft.stage);
        if (draft.answers && typeof draft.answers === "object") setAnswers(draft.answers);
      }
    } catch {
      /* a corrupt draft just means starting fresh */
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      window.localStorage.setItem(
        DRAFT_KEY,
        JSON.stringify({ name, country, field, stage, answers })
      );
    } catch {
      /* storage full or blocked — not worth interrupting anyone over */
    }
  }, [loaded, name, country, field, stage, answers]);

  const checkEntitlement = useCallback(async (forEmail: string) => {
    if (!forEmail || !forEmail.includes("@")) return;
    try {
      const res = await fetch("/api/entitlement", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: forEmail, product: "cv_build" }),
      });
      const data = await res.json();
      setEntitled(Boolean(data.entitled));
      setIterationsLeft(data.iterationsLeft ?? 0);
    } catch {
      /* leave the free path up if we can't tell */
    }
  }, []);

  useEffect(() => {
    const t = setTimeout(() => checkEntitlement(email), 400);
    return () => clearTimeout(t);
  }, [email, checkEntitlement]);

  async function build(e?: React.FormEvent) {
    e?.preventDefault();
    if (!stage) {
      setError("Pick where you are right now first.");
      return;
    }
    setLoading(true);
    setError(null);
    setPaywall(false);
    track("tool_submit", { tool: "cv_build" });
    try {
      window.localStorage.setItem("fledgy_email", email);
      fireReferral(email);
      const res = await fetch("/api/cv/build", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, name, country, field, stage, answers }),
      });
      const data = await res.json();
      if (!res.ok) {
        if (data.paywall) setPaywall(true);
        if (data.exhausted) {
          setExhausted(true);
          setIterationsLeft(0);
        }
        throw new Error(data.error || "Something went wrong.");
      }
      setResult(data);
      if (typeof data.iterationsLeft === "number") setIterationsLeft(data.iterationsLeft);
      track(data.cv ? "refined_output" : "score_shown", { tool: "cv_build" });
      if (data.locked) checkEntitlement(email);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  function scoreIt() {
    if (!result?.cv) return;
    try {
      window.sessionStorage.setItem(
        HANDOFF_KEY,
        JSON.stringify({ cv: result.cv, country, field })
      );
    } catch {
      /* fall through: they can still paste it */
    }
    track("cv_build_to_score", {});
    router.push("/cv?from=builder");
  }

  function downloadTxt() {
    if (!result?.cv) return;
    const blob = new Blob([result.cv], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "fledgy-cv.txt";
    a.click();
    URL.revokeObjectURL(url);
  }

  const questions = stage ? STAGES[stage].questions : [];

  return (
    <main className="flex flex-1 flex-col items-center bg-page">
      <div className="w-full max-w-2xl px-5 py-10 sm:px-6 sm:py-12">
        <div className="flex items-start justify-between">
          <span className="inline-block rounded-full bg-brand-teal-tint px-2.5 py-1 text-xs font-bold tracking-widest text-brand-teal-dark">
            {entitled ? "UNLOCKED · CV BUILDER" : "FREE · CV BLUEPRINT"}
          </span>
          <Mark size={40} opacity={0.85} />
        </div>
        <h1 className="mt-3 text-3xl font-semibold text-ink">Make my CV</h1>
        <p className="mt-2 text-ink-muted">
          No CV yet? Answer a few questions in your own words — rough notes are
          fine. We&apos;ll build it the way recruiters in your target country
          expect.{" "}
          <Link href="/cv" className="font-semibold text-brand-teal underline">
            Already have one? Score it instead.
          </Link>
        </p>

        <form onSubmit={build} className="mt-8 space-y-5">
          <input
            type="email"
            className={inputCls}
            placeholder={entitled ? "The email you bought with" : "Your email (so we can save your CV)"}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <input
              className={inputCls}
              placeholder="Target country (e.g. Germany)"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              required
            />
            <input
              className={inputCls}
              placeholder="Role or field (e.g. Marketing intern)"
              value={field}
              onChange={(e) => setField(e.target.value)}
              required
            />
          </div>
          <input
            className={inputCls}
            placeholder="Your name as it should appear (optional)"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <fieldset>
            <legend className="text-sm font-semibold text-ink">Where are you right now?</legend>
            <div className="mt-2 grid gap-3 sm:grid-cols-2">
              {(Object.keys(STAGES) as Stage[]).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStage(s)}
                  aria-pressed={stage === s}
                  className={`rounded-xl border px-4 py-3 text-left transition ${
                    stage === s
                      ? "border-brand-teal bg-brand-teal-tint"
                      : "border-line bg-white hover:border-brand-teal"
                  }`}
                >
                  <span className="block text-sm font-semibold text-ink">{STAGES[s].title}</span>
                  <span className="mt-0.5 block text-xs text-ink-muted">{STAGES[s].blurb}</span>
                </button>
              ))}
            </div>
          </fieldset>

          {questions.map((q) => (
            <div key={q.id}>
              <label htmlFor={`q-${q.id}`} className="text-sm font-semibold text-ink">
                {q.label}
              </label>
              <p className="mt-0.5 text-xs leading-relaxed text-ink-muted">{q.hint}</p>
              <textarea
                id={`q-${q.id}`}
                className={`${inputCls} mt-2 h-24`}
                placeholder={q.placeholder}
                value={answers[q.id] ?? ""}
                maxLength={2500}
                onChange={(e) => setAnswers((a) => ({ ...a, [q.id]: e.target.value }))}
              />
            </div>
          ))}

          {stage && (
            <>
              <p className="text-xs text-ink-faint">
                🔒 Your answers stay in this browser and are sent only to write
                your CV. We don&apos;t store them.
              </p>
              <button
                type="submit"
                disabled={loading || (entitled && iterationsLeft <= 0 && !!result)}
                className="w-full rounded-lg bg-brand-teal px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand-teal-dark disabled:opacity-50"
              >
                {loading
                  ? "Building your CV…"
                  : entitled
                    ? result?.cv
                      ? `Rebuild it (${iterationsLeft} of ${CV_BUILD_ITERATIONS} left)`
                      : "Build my CV"
                    : "Get my free CV blueprint"}
              </button>
            </>
          )}
        </form>

        {loading && <AnalysisLoader tool="cv_build" context={country} />}

        {error && paywall && (
          <div className="mt-6">
            <p className="mb-3 text-sm text-ink-muted">{error}</p>
            <Paywall
              product="cv_build"
              email={email}
              heading="Get your complete CV"
              subheading={`Your whole CV written from your answers and formatted for ${country || "your target country"}, as a polished PDF — plus ${CV_BUILD_ITERATIONS} rebuilds.`}
            />
          </div>
        )}
        {error && exhausted && (
          <div className="mt-6">
            <p className="mb-3 rounded-lg border border-cream-deep bg-cream px-4 py-3 text-sm text-ink">
              {error}
            </p>
            <Paywall
              product="cv_build"
              email={email}
              heading="Need more rebuilds?"
              subheading={`Another purchase tops you back up to ${CV_BUILD_ITERATIONS} rebuilds.`}
            />
          </div>
        )}
        {error && !paywall && !exhausted && (
          <p className="mt-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </p>
        )}

        {result && (
          <div className="mt-8 card-lift rounded-2xl border border-line bg-white p-5 shadow-sm sm:p-6">
            <span className="inline-block rounded-full bg-brand-teal-tint px-2.5 py-1 text-xs font-bold tracking-widest text-brand-teal-dark">
              {result.cv ? "YOUR CV" : "YOUR CV BLUEPRINT"}
            </span>

            <h2 className="mt-4 text-base font-semibold text-ink">
              The shape for {country || "your target country"}
            </h2>
            <p className="mt-1 text-sm text-ink-muted">
              {result.blueprint.pages} page{result.blueprint.pages === 1 ? "" : "s"}, in this order:
            </p>
            <ol className="mt-2 flex flex-wrap gap-2">
              {result.blueprint.sections.map((s, i) => (
                <li
                  key={i}
                  className="rounded-full border border-line bg-page px-3 py-1 text-xs font-semibold text-ink"
                >
                  {i + 1}. {s}
                </li>
              ))}
            </ol>
            <ul className="mt-3 space-y-1.5">
              {result.blueprint.conventions.map((c, i) => (
                <li key={i} className="flex gap-2 text-sm text-ink">
                  <span className="text-brand-teal">•</span>
                  <span>{c}</span>
                </li>
              ))}
            </ul>

            {!result.cv && (
              <>
                <h2 className="mt-6 text-base font-semibold text-ink">Your opening profile</h2>
                <p className="mt-2 rounded-lg border border-line bg-page p-4 text-sm leading-relaxed text-ink">
                  {result.profile}
                </p>
              </>
            )}

            {result.cv && (
              <div className="mt-6">
                <pre className="max-h-[32rem] overflow-y-auto whitespace-pre-wrap rounded-lg border border-line bg-page p-4 text-xs leading-relaxed text-ink">
                  {result.cv}
                </pre>
                <p className="mt-2 text-xs leading-relaxed text-ink-faint">
                  Anything in [brackets] is a gap for you to fill — we never
                  invent numbers or details.
                </p>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => result.cv && printCv(result.cv)}
                    className="flex w-full items-center justify-center rounded-xl bg-brand-teal px-4 py-3.5 text-base font-semibold text-white transition hover:bg-brand-teal-dark sm:text-sm"
                  >
                    Download polished PDF
                  </button>
                  <button
                    type="button"
                    onClick={downloadTxt}
                    className="flex w-full items-center justify-center rounded-xl border border-brand-teal px-4 py-3.5 text-base font-semibold text-brand-teal transition hover:bg-brand-teal-tint sm:text-sm"
                  >
                    Plain text (.txt)
                  </button>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-ink-faint">
                  About {estimatePages(result.cv)} page
                  {estimatePages(result.cv) === 1 ? "" : "s"}. The PDF opens your
                  print dialog — choose Save as PDF.
                </p>
                <button
                  type="button"
                  onClick={scoreIt}
                  className="mt-4 w-full rounded-xl border border-brand-orange-tint px-4 py-3 text-sm font-semibold text-brand-orange transition hover:bg-brand-orange-tint"
                >
                  Now score this draft →
                </button>
              </div>
            )}

            <h2 className="mt-6 text-base font-semibold text-ink">
              {result.cv ? "What would make it stronger, ranked by impact" : "Two ways to strengthen it"}
            </h2>
            <ul className="mt-2 space-y-2">
              {result.tips.map((tip, i) => (
                <li key={i} className="flex gap-2 text-sm text-ink">
                  <span className="text-brand-teal">•</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>

            {result.locked && (
              <div className="mt-6 border-t border-line pt-6">
                <Paywall
                  product="cv_build"
                  email={email}
                  heading="Want the whole CV, ready to send?"
                  subheading={`Your blueprint and profile are free. Unlocking writes your complete CV from your answers, formatted for ${country || "your target country"}, as a polished PDF — and you can score it straight away.`}
                  teaser={
                    result.lockedTipCount
                      ? `${result.lockedTipCount} bigger improvements are still locked`
                      : undefined
                  }
                />
              </div>
            )}
          </div>
        )}

        {(result || error) && <NeedHelp className="mt-5" />}
      </div>
    </main>
  );
}
