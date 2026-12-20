"use client";

import { useCallback, useEffect, useState } from "react";

type Inquiry = {
  email: string;
  mentorId: string;
  mentorLabel: string;
  message?: string;
  name?: string;
  at: string;
};

type Lead = {
  email: string;
  source?: string;
  role?: string;
  name?: string;
  expertise?: string;
  tools?: string[];
  firstSeen?: string;
};

// Every load reads ~3 KV commands per lead. A 20-second poll in a forgotten
// tab burned the whole Upstash free tier (500k commands/month) in Dec 2026,
// so: auto-refresh rarely, and never while the tab is hidden.
const REFRESH_MS = 10 * 60 * 1000;

// The only products that carry rewrites. Kept explicit rather than derived
// so a new product cannot silently appear in an admin tool unreviewed.
const REWRITE_PRODUCTS = ["cv", "essay"] as const;
type RewriteProduct = (typeof REWRITE_PRODUCTS)[number];

type RewriteState = {
  product: RewriteProduct;
  owned: boolean;
  left: number;
  total: number;
};

function isTest(email: string) {
  return email.startsWith("kv-test") || email.startsWith("reftest-");
}

function formatDate(iso?: string) {
  if (!iso) return "—";
  const d = new Date(iso);
  if (isNaN(d.getTime())) return "—";
  return d.toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function LeadsDashboard() {
  const [key, setKey] = useState("");
  const [keyInput, setKeyInput] = useState("");
  const [leads, setLeads] = useState<Lead[] | null>(null);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [updatedAt, setUpdatedAt] = useState<Date | null>(null);
  const [showTest, setShowTest] = useState(false);

  // Rewrite restore. Lives here rather than in a script because Arshkiran
  // does not use a terminal, and "we cannot give you what you paid for" is
  // not an acceptable answer to a buyer whose rewrite was eaten by a failure.
  const [rwEmail, setRwEmail] = useState("");
  const [rwRows, setRwRows] = useState<RewriteState[] | null>(null);
  const [rwBusy, setRwBusy] = useState<string | null>(null);
  const [rwNote, setRwNote] = useState<string | null>(null);

  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("key");
    const saved = window.localStorage.getItem("fledgy_admin_key");
    const k = fromUrl || saved || "";
    if (k) {
      setKey(k);
      window.localStorage.setItem("fledgy_admin_key", k);
    }
  }, []);

  const load = useCallback(async (k: string) => {
    if (!k) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/leads?key=${encodeURIComponent(k)}`);
      if (res.status === 404) {
        setError("Wrong key — access denied.");
        setLeads(null);
        return;
      }
      const data = await res.json();
      setLeads(Array.isArray(data.leads) ? data.leads : []);
      setInquiries(Array.isArray(data.inquiries) ? data.inquiries : []);
      setUpdatedAt(new Date());
    } catch {
      setError("Could not load leads. Try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!key) return;
    load(key);
    let last = Date.now();
    const tick = () => {
      if (document.visibilityState !== "visible") return;
      if (Date.now() - last < REFRESH_MS) return;
      last = Date.now();
      load(key);
    };
    const id = setInterval(tick, 60 * 1000);
    document.addEventListener("visibilitychange", tick);
    return () => {
      clearInterval(id);
      document.removeEventListener("visibilitychange", tick);
    };
  }, [key, load]);

  function submitKey(e: React.FormEvent) {
    e.preventDefault();
    const k = keyInput.trim();
    if (!k) return;
    window.localStorage.setItem("fledgy_admin_key", k);
    setKey(k);
  }

  function signOut() {
    window.localStorage.removeItem("fledgy_admin_key");
    setKey("");
    setKeyInput("");
    setLeads(null);
    setInquiries([]);
  }

  // Reads the live entitlement for each rewriting product. /api/entitlement
  // is public and takes an email, so no admin key is needed just to look.
  const checkRewrites = useCallback(async (emailToCheck: string) => {
    const target = emailToCheck.trim().toLowerCase();
    if (!target.includes("@")) {
      setRwNote("Enter a valid email.");
      setRwRows(null);
      return;
    }
    setRwNote(null);
    setRwBusy("check");
    try {
      const rows = await Promise.all(
        REWRITE_PRODUCTS.map(async (product) => {
          const res = await fetch("/api/entitlement", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email: target, product }),
          });
          const d = await res.json();
          return {
            product,
            owned: Boolean(d.entitled),
            left: Number(d.iterationsLeft ?? 0),
            total: Number(d.iterationsTotal ?? 0),
          } as RewriteState;
        })
      );
      setRwRows(rows);
      if (!rows.some((r) => r.owned)) setRwNote("This email hasn't bought anything.");
    } catch {
      setRwNote("Couldn't read that account.");
      setRwRows(null);
    } finally {
      setRwBusy(null);
    }
  }, []);

  // The admin key goes in a bearer header, not the query string the older
  // /api/leads call uses — a secret in a URL ends up in server logs and
  // browser history.
  const restoreRewrites = useCallback(
    async (product: RewriteProduct) => {
      const target = rwEmail.trim().toLowerCase();
      setRwBusy(product);
      setRwNote(null);
      try {
        const res = await fetch("/api/admin/iterations", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${key}`,
          },
          body: JSON.stringify({ email: target, product, used: 0 }),
        });
        const d = await res.json();
        if (!res.ok) {
          setRwNote(d.error || "Restore failed.");
          return;
        }
        setRwNote(`Restored ${target} — ${product} back to ${d.remaining} rewrites.`);
        await checkRewrites(target);
      } catch {
        setRwNote("Restore failed.");
      } finally {
        setRwBusy(null);
      }
    },
    [rwEmail, key, checkRewrites]
  );

  // Gate: ask for the key if we don't have one.
  if (!key) {
    return (
      <main className="flex flex-1 flex-col items-center justify-center bg-page px-6 py-16">
        <form
          onSubmit={submitKey}
          className="w-full max-w-sm rounded-2xl border border-line bg-white p-6 shadow-sm"
        >
          <h1 className="text-xl font-semibold text-ink">
            Fledgy Leads
          </h1>
          <p className="mt-1 text-sm text-ink-muted">
            Enter your admin key to view signups.
          </p>
          <input
            type="password"
            className="mt-4 w-full rounded-lg border border-line bg-white px-4 py-3 text-sm text-ink placeholder-ink-faint focus:border-brand-orange focus:outline-none"
            placeholder="Admin key"
            value={keyInput}
            onChange={(e) => setKeyInput(e.target.value)}
          />
          <button
            type="submit"
            className="mt-3 w-full rounded-lg bg-brand-orange px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand-orange"
          >
            View dashboard
          </button>
        </form>
      </main>
    );
  }

  const all = leads || [];
  const real = all.filter((l) => !isTest(l.email));
  const shown = (showTest ? all : real).slice().sort((a, b) => {
    // Newest first by first-seen date; undated (pre-tracking) rows sink to the
    // bottom. Ties fall back to email for a stable order.
    const ta = a.firstSeen ? Date.parse(a.firstSeen) : NaN;
    const tb = b.firstSeen ? Date.parse(b.firstSeen) : NaN;
    const va = isNaN(ta) ? -Infinity : ta;
    const vb = isNaN(tb) ? -Infinity : tb;
    return vb - va || a.email.localeCompare(b.email);
  });
  const tool = real.filter((l) => l.source === "tool");
  const seekers = real.filter(
    (l) => l.source === "mentors" && l.role === "seeker"
  );
  const experts = real.filter(
    (l) => l.source === "mentors" && l.role === "mentor"
  );

  const realInquiries = inquiries.filter((i) => !isTest(i.email));
  // Which mentor people actually ask for — the whole point of listing a few
  // anonymously before putting more up.
  const byMentor = new Map<string, number>();
  realInquiries.forEach((i) =>
    byMentor.set(i.mentorLabel, (byMentor.get(i.mentorLabel) || 0) + 1)
  );

  const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
  const newThisWeek = real.filter((l) => {
    const t = l.firstSeen ? Date.parse(l.firstSeen) : NaN;
    return !isNaN(t) && t >= weekAgo;
  }).length;

  const tiles = [
    { label: "Total signups", value: real.length },
    { label: "New this week", value: newThisWeek },
    { label: "Tool users", value: tool.length },
    { label: "Mentor waitlist", value: seekers.length },
    { label: "Mentor applicants", value: experts.length },
    { label: "Mentor enquiries", value: realInquiries.length },
  ];

  const toolUsage: Record<"essay" | "cv" | "careers", number> = {
    essay: 0,
    cv: 0,
    careers: 0,
  };
  real.forEach((l) =>
    (l.tools || []).forEach((t) => {
      if (t === "essay" || t === "cv" || t === "careers") toolUsage[t]++;
    })
  );
  const toolLabels: Record<"essay" | "cv" | "careers", string> = {
    essay: "Essay",
    cv: "CV",
    careers: "Career",
  };

  return (
    <main className="flex flex-1 flex-col items-center bg-page">
      <div className="w-full max-w-4xl px-5 py-10 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-semibold text-ink">
              Fledgy Leads
            </h1>
            <p className="mt-1 text-xs text-ink-faint">
              {updatedAt
                ? `Updated ${updatedAt.toLocaleTimeString()}${
                    loading ? " · refreshing…" : ""
                  }`
                : "Loading…"}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => load(key)}
              className="rounded-lg border border-brand-orange-tint px-3 py-2 text-sm font-medium text-brand-orange hover:bg-brand-orange-tint"
            >
              Refresh
            </button>
            <a
              href={`/api/leads?key=${encodeURIComponent(key)}&format=csv`}
              className="rounded-lg bg-brand-orange px-3 py-2 text-sm font-semibold text-white hover:bg-brand-orange"
            >
              Export CSV
            </a>
            <button
              onClick={signOut}
              className="rounded-lg border border-line px-3 py-2 text-sm text-ink-muted hover:bg-white"
            >
              Sign out
            </button>
          </div>
        </div>

        {error && (
          <p className="mt-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </p>
        )}

        {!error && (
          <>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {tiles.map((t) => (
                <div
                  key={t.label}
                  className="rounded-xl border border-line bg-white p-4"
                >
                  <p className="text-3xl font-semibold text-ink">
                    {t.value}
                  </p>
                  <p className="mt-1 text-xs font-medium text-ink-muted">
                    {t.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
              <span className="font-medium text-ink-muted">Tool usage:</span>
              {(["essay", "cv", "careers"] as const).map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-line bg-white px-3 py-1 text-ink-muted"
                >
                  {toolLabels[t]}: <b className="text-ink">{toolUsage[t]}</b>
                </span>
              ))}
              <span className="text-ink-faint">(recorded from now on)</span>
            </div>

            {realInquiries.length > 0 && (
              <div className="mt-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-sm font-semibold text-ink">
                    Mentor enquiries
                  </h2>
                  <a
                    href={`/api/leads?key=${encodeURIComponent(
                      key
                    )}&format=inquiries-csv`}
                    className="text-xs font-medium text-brand-orange hover:underline"
                  >
                    Export enquiries CSV
                  </a>
                </div>
                <div className="mt-2 flex flex-wrap gap-2 text-xs">
                  {Array.from(byMentor.entries()).map(([label, n]) => (
                    <span
                      key={label}
                      className="rounded-full border border-line bg-white px-3 py-1 text-ink-muted"
                    >
                      {label}: <b className="text-ink">{n}</b>
                    </span>
                  ))}
                </div>
                <div className="mt-3 space-y-2">
                  {realInquiries.map((i, idx) => (
                    <div
                      key={`${i.email}-${i.at}-${idx}`}
                      className="rounded-xl border border-line bg-white p-4"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="text-sm font-semibold text-ink">
                          {i.mentorLabel}
                        </p>
                        <p className="text-xs text-ink-faint">
                          {formatDate(i.at)}
                        </p>
                      </div>
                      <p className="mt-1 text-xs text-ink-muted">
                        {i.name ? `${i.name} · ` : ""}
                        <a
                          href={`mailto:${i.email}`}
                          className="text-brand-teal hover:underline"
                        >
                          {i.email}
                        </a>
                      </p>
                      {i.message && (
                        <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-ink-muted">
                          {i.message}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-6 rounded-xl border border-line bg-white p-5">
              <h2 className="text-base font-semibold text-ink">Rewrites</h2>
              <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                Check what a buyer has left, and give it back if a failed
                generation ate it. Clicking an email in the table below fills
                this in.
              </p>

              <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                <input
                  type="email"
                  value={rwEmail}
                  onChange={(e) => setRwEmail(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") checkRewrites(rwEmail);
                  }}
                  placeholder="buyer@example.com"
                  className="flex-1 rounded-lg border border-line px-3 py-2 text-sm text-ink placeholder-ink-faint focus:border-brand-teal focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => checkRewrites(rwEmail)}
                  disabled={rwBusy === "check"}
                  className="rounded-lg bg-brand-teal px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-teal-dark disabled:opacity-50"
                >
                  {rwBusy === "check" ? "Checking…" : "Check"}
                </button>
              </div>

              {rwRows && (
                <div className="mt-3 space-y-2">
                  {rwRows
                    .filter((r) => r.owned)
                    .map((r) => (
                      <div
                        key={r.product}
                        className="flex items-center justify-between gap-3 rounded-lg border border-cream-deep bg-cream px-3 py-2"
                      >
                        <span className="text-sm text-ink">
                          <strong className="uppercase">{r.product}</strong>{" "}
                          — {r.left} of {r.total} rewrites left
                          {r.left === 0 && (
                            <span className="ml-2 rounded-full bg-brand-orange-tint px-2 py-0.5 text-xs font-semibold text-brand-orange-dark">
                              stuck
                            </span>
                          )}
                        </span>
                        <button
                          type="button"
                          onClick={() => restoreRewrites(r.product)}
                          disabled={rwBusy === r.product || r.left === r.total}
                          className="shrink-0 rounded-lg border border-brand-teal px-3 py-1.5 text-xs font-semibold text-brand-teal transition hover:bg-brand-teal-tint disabled:opacity-40"
                        >
                          {rwBusy === r.product ? "Restoring…" : "Restore"}
                        </button>
                      </div>
                    ))}
                </div>
              )}

              {rwNote && (
                <p className="mt-3 text-sm text-ink-muted">{rwNote}</p>
              )}
            </div>

            <label className="mt-4 flex items-center gap-2 text-xs text-ink-faint">
              <input
                type="checkbox"
                checked={showTest}
                onChange={(e) => setShowTest(e.target.checked)}
              />
              Show test rows
            </label>

            <div className="mt-3 overflow-x-auto rounded-xl border border-line bg-white">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead>
                  <tr className="border-b border-line text-xs uppercase tracking-wide text-ink-faint">
                    <th className="px-4 py-3 font-medium">Date</th>
                    <th className="px-4 py-3 font-medium">Email</th>
                    <th className="px-4 py-3 font-medium">Source</th>
                    <th className="px-4 py-3 font-medium">Role</th>
                    <th className="px-4 py-3 font-medium">Name</th>
                    <th className="px-4 py-3 font-medium">Field</th>
                    <th className="px-4 py-3 font-medium">Tools used</th>
                  </tr>
                </thead>
                <tbody>
                  {shown.map((l) => (
                    <tr
                      key={l.email}
                      className={`border-b border-cream ${
                        isTest(l.email) ? "opacity-40" : ""
                      }`}
                    >
                      <td className="whitespace-nowrap px-4 py-3 text-ink-muted">
                        {formatDate(l.firstSeen)}
                      </td>
                      <td className="px-4 py-3 text-ink">
                        <button
                          type="button"
                          onClick={() => {
                            setRwEmail(l.email);
                            checkRewrites(l.email);
                          }}
                          className="text-left hover:text-brand-teal hover:underline"
                          title="Check this buyer's rewrites"
                        >
                          {l.email}
                        </button>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                            l.source === "mentors"
                              ? "bg-brand-teal-tint text-brand-teal-dark"
                              : "bg-brand-orange-tint text-brand-orange-dark"
                          }`}
                        >
                          {l.source || "tool"}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-ink-muted">
                        {l.role || "—"}
                      </td>
                      <td className="px-4 py-3 text-ink-muted">
                        {l.name || "—"}
                      </td>
                      <td className="px-4 py-3 text-ink-muted">
                        {l.expertise || "—"}
                      </td>
                      <td className="px-4 py-3 text-ink-muted">
                        {l.tools && l.tools.length
                          ? l.tools
                              .map((t) =>
                                t === "careers"
                                  ? "Career"
                                  : t === "cv"
                                  ? "CV"
                                  : t === "essay"
                                  ? "Essay"
                                  : t
                              )
                              .join(", ")
                          : "—"}
                      </td>
                    </tr>
                  ))}
                  {shown.length === 0 && (
                    <tr>
                      <td
                        colSpan={7}
                        className="px-4 py-8 text-center text-sm text-ink-faint"
                      >
                        No signups yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
