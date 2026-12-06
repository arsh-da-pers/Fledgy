// Fledgy's paid catalogue.
//
// THE PRINCIPLE: every tool gives a real, useful, free result — a score out of
// 100, an honest verdict, and the specific fixes. Nobody leaves empty-handed
// and nothing useful is hidden behind an email wall. Payment is for the deep
// work: the full report and the document written for you.
//
// THE LADDER lives in the *_CENTS constants below — deliberately not restated
// here. This comment used to list the prices and every one of them went stale
// the moment someone edited a constant, which is how the bundle came to
// advertise a saving it no longer gave. Read the constants; they are the truth.
//
// TWO RULES THE NUMBERS MUST KEEP, whatever they are:
//
//  1. The mentor session stays the most expensive thing on the site. It is
//     the only one that costs a human being their time, and if a generated
//     document ever matches it the human session reads as poor value.
//
//  2. The bundle must cost MORE than either product it contains. It bundles
//     the careers report and the written CV, so a bundle priced below the
//     standalone careers report makes that report strictly dominated — more
//     money for less — and nobody rational buys it.
//
// TO CHANGE A PRICE: edit one *_CENTS constant. Display strings and the
// bundle's saving line are derived from it, so nothing can disagree.

export type ProductId = "essay" | "cv" | "careers" | "cv_careers" | "cv_build";

export type Product = {
  id: ProductId;
  /** Shown on the Stripe line item and the buyer's receipt. */
  name: string;
  /** One line on the paywall card. */
  tagline: string;
  description: string;
  /** Smallest currency unit — 1900 = $19.00. */
  priceCents: number;
  priceDisplay: string;
  /** What the buyer gets, in their words. */
  includes: string[];
  /** How many times they can regenerate their document. 0 = nothing to rewrite. */
  iterations: number;
  /** Where to send them after paying. Must be a path on this site. */
  returnTo: string;
  /** What this tool gives away free, stated plainly and kept honest. */
  freeTier: string;
  /** For a bundle: the products it grants. Empty for a single product. */
  grants: ProductId[];
};

/**
 * THE KILL SWITCH. While false, nothing on the site is gated — every tool
 * behaves as though the visitor owns everything, paywalls never render, and no
 * checkout is offered. Use it whenever the paid experience can't be honoured:
 * before the live Stripe key exists, during an outage, or to pull selling
 * without reverting code.
 *
 * The rule it protects: never show someone a paywall we can't take money
 * through. A visitor who is offered less for free AND cannot buy the rest is
 * strictly worse off than before we shipped any of this.
 *
 * TO TURN PAYMENTS ON: add STRIPE_SECRET_KEY for Production in Vercel, then
 * set this to true and deploy. That is the whole change.
 */
export const PAYWALLS_ENABLED = true;

/**
 * Master switch for pricing. While false, /api/checkout refuses to create a Stripe session
 * and every paywall shows a "pricing soon" state, so nobody can be charged
 * mid-change. Flip to false to pull all selling at once without redeploying
 * page by page.
 */
export const PRICE_CONFIRMED = true;

export const CURRENCY = "usd";

// Prices live here as cents and everything else is derived, because the one
// way this file goes wrong is priceCents and priceDisplay disagreeing after a
// hurried edit — then Stripe charges one number while the page promises another.
const ESSAY_CENTS = 500;
const CAREERS_CENTS = 1800;
const CV_CENTS = 500;
const BUNDLE_CENTS = 2000;
// The guided first-CV builder, for people with no CV to score yet. Same price
// as the CV rewrite (the user's call, 2026-12-05): it is the same deliverable
// — a typeset CV and rebuilds — reached from a blank page instead of a draft.
const CV_BUILD_CENTS = 500;
// A 1:1 mentor session. It isn't a Stripe product — payment is arranged when
// the session is confirmed — but the price belongs here with the others so the
// ladder can be read, and enforced, in one place.
const MENTOR_CENTS = 2900;

/** "$9" / "$22.50" — trailing .00 dropped so whole dollars read cleanly. */
const usd = (cents: number) =>
  `$${(cents / 100).toFixed(2).replace(/\.00$/, "")}`;

// Worked out rather than written by hand: a hardcoded "saves $12" quietly
// becomes a lie the moment any of the three prices moves.
const BUNDLE_SAVING = usd(CV_CENTS + CAREERS_CENTS - BUNDLE_CENTS);

/** The mentor session price, in cents and as the string every page shows. */
export const MENTOR_PRICE_CENTS = MENTOR_CENTS;
export const MENTOR_PRICE = usd(MENTOR_CENTS);

/**
 * Rule 1, checked rather than trusted: the mentor session must stay the
 * priciest thing on the site. A generated document that matches or beats a
 * human's time makes that human session read as poor value. This throws at
 * import time — on a Vercel build, before anyone sees the page — so a bad
 * price can't ship quietly.
 */
const DEAREST_PRODUCT = Math.max(
  ESSAY_CENTS,
  CAREERS_CENTS,
  CV_CENTS,
  BUNDLE_CENTS,
  CV_BUILD_CENTS
);
if (MENTOR_CENTS <= DEAREST_PRODUCT) {
  throw new Error(
    `Pricing rule broken: the mentor session (${usd(MENTOR_CENTS)}) must cost ` +
      `more than every product on the site (dearest is ${usd(DEAREST_PRODUCT)}).`
  );
}

export const PRODUCTS: Record<ProductId, Product> = {
  essay: {
    id: "essay",
    name: "Fledgy Essay Report + Rewrite",
    tagline: "The full report, and your essay rewritten in your own voice",
    description:
      "A full report on your essay against what admissions readers actually look for, plus your essay rewritten — keeping your voice, not replacing it. Rewrite it up to 2 times.",
    priceCents: ESSAY_CENTS,
    priceDisplay: usd(ESSAY_CENTS),
    includes: [
      "The full report — structure, opening, evidence and ending, each with the specific fix",
      "Your essay rewritten in your own voice, not replaced with generic prose",
      "2 rewrites, so you can push it further after reading the report",
      "Written for readers outside the US and UK, not just American admissions",
    ],
    iterations: 2,
    returnTo: "/essay",
    freeTier:
      "Your score out of 100, an honest verdict, and three real fixes — always free.",
    grants: [],
  },

  careers: {
    id: "careers",
    name: "Fledgy Full Career Report",
    tagline: "Every career matched to you, and the plan to get there",
    description:
      "Your complete career report: every career matched to your personality and aptitude scores, why each one fits you specifically, and a concrete action plan.",
    priceCents: CAREERS_CENTS,
    priceDisplay: usd(CAREERS_CENTS),
    includes: [
      "Every matched career, not just the first one",
      "Why each fits your actual personality and aptitude scores",
      "Your action plan — the concrete next steps to get there",
      "Saved to your email, so you can come back to it any time",
    ],
    iterations: 0,
    returnTo: "/careers",
    freeTier:
      "Your personality and aptitude scores, your career type, your profile read, and one of your matched careers — always free.",
    grants: [],
  },

  cv: {
    id: "cv",
    name: "Fledgy CV Report + Written CV",
    tagline: "The full report, and a CV written for you",
    description:
      "A section-by-section report on your CV for your target country, plus a complete CV rewritten and formatted the way that country's recruiters expect, downloadable as a polished PDF. Rewrite it up to 3 times.",
    priceCents: CV_CENTS,
    priceDisplay: usd(CV_CENTS),
    includes: [
      "A complete CV written for you, formatted for your target country",
      "Cross-cultural checks — photo, age, dates, length and tone, by country",
      "Action-led bullets rewritten to show real impact, never invented",
      "Download it as a polished, typeset PDF ready to send",
      "3 rewrites, so you can refine it as you apply",
    ],
    iterations: 3,
    returnTo: "/cv",
    freeTier:
      "Your score out of 100, an honest verdict, and two real fixes — always free.",
    grants: [],
  },

  cv_careers: {
    id: "cv_careers",
    name: "Fledgy CV + Career Report Bundle",
    tagline: "Work out the direction, then build the CV for it",
    description:
      "Your full career report and your CV written for you — the direction and the document together, for less than either plus the other.",
    priceCents: BUNDLE_CENTS,
    priceDisplay: usd(BUNDLE_CENTS),
    includes: [
      "Everything in the full career report — every matched career and your action plan",
      "Everything in the CV product — your CV written for your target country, as a polished PDF",
      "3 CV rewrites included",
      `Saves ${BUNDLE_SAVING} against buying the two separately`,
    ],
    iterations: 3,
    returnTo: "/careers",
    freeTier: "",
    grants: ["cv", "careers"],
  },

  cv_build: {
    id: "cv_build",
    name: "Fledgy CV Builder — Your First CV",
    tagline: "Never made a CV? We'll build your first one with you",
    description:
      "A guided interview that draws out what you've actually done — projects, college roles, part-time work — and turns it into a complete CV for your target country, plus the steps that would make it stronger. Rebuild it up to 3 times.",
    priceCents: CV_BUILD_CENTS,
    priceDisplay: usd(CV_BUILD_CENTS),
    includes: [
      "Your complete CV, written from your answers and formatted for your target country",
      "Download it as a polished, typeset PDF ready to send",
      "Every step that would strengthen it, ranked by impact",
      "Nothing invented: where a number would help, we mark the gap for you to fill",
      "3 rebuilds, so you can add more as you go",
    ],
    iterations: 3,
    returnTo: "/cv-builder",
    freeTier:
      "Your CV blueprint for your target country — length, section order and conventions — your opening profile, and two ways to strengthen it. Always free.",
    grants: [],
  },
};

/** Products a buyer actually receives from a purchase (a bundle fans out). */
export function grantedBy(id: ProductId): ProductId[] {
  const p = PRODUCTS[id];
  return p.grants.length > 0 ? p.grants : [id];
}

export function getProduct(id: unknown): Product | null {
  if (typeof id !== "string") return null;
  return PRODUCTS[id as ProductId] ?? null;
}

export function isProductId(id: unknown): id is ProductId {
  return typeof id === "string" && id in PRODUCTS;
}

/** Read directly by the CV page and its API route. */
export const CV_ITERATIONS = PRODUCTS.cv.iterations;
export const ESSAY_ITERATIONS = PRODUCTS.essay.iterations;
export const CV_BUILD_ITERATIONS = PRODUCTS.cv_build.iterations;
