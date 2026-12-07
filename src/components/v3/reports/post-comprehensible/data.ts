// ============================================================================
// File Path: src/components/v3/reports/post-comprehensible/data.ts
// Why: Every number in report 14, "Checked, Not Understood": the Lean proof
//      of the Riemann Hypothesis (20 Nov 2026), how it was checked, how it
//      shrank, older computer proofs for scale, the December encryption
//      scare, and a claim-by-claim check of Jim VandeHei's Axios column
//      "The age of post-comprehensible AI" (7 Dec 2026). Sources are named
//      next to each block and printed in the report.
// ============================================================================

/** Size of each version of the proof, Lean source under src (A. Sutherland, MIT). */
export const PROOF_SIZE = {
  original: { date: "2026-11-20", files: 175187, lines: 17374215, code: 15531759, by: "Levent Alpöge" },
  readable: { date: "2026-11-25", files: 803, lines: 477124, code: 299902, by: "Luke Sernau and others" },
  compact: { date: "2026-11-25", files: 794, lines: 112827, code: 76149, by: "Luke Sernau and others" },
} as const
export type ProofVersion = keyof typeof PROOF_SIZE

/** Size of the exported raw proof the kernels check (original version), bytes. */
export const EXPORT_BYTES = 61570595788
/** Declarations accepted by con-leche on the full export. */
export const DECLARATIONS = 1468418

/** Lean FRO + Mathlib Initiative joint certification, posted 21 Nov 2026 13:55. */
export const CERTIFIED_AT = "2026-11-21T13:55:00Z"
export const RELEASED_AT = "2026-11-20T00:00:00Z"

export type Check = {
  key: string
  name: string
  /** UTC finish time. */
  done: string
  /** Wall-clock duration, minutes. */
  minutes: number
  threads: number | null
  independent: boolean
}

/**
 * Checks of the original proof, from Sutherland's page (math.mit.edu/~drew/grh,
 * all finished by 27 Nov 2026). "independent" = a kernel written separately
 * from Lean's own.
 */
export const CHECKS: Check[] = [
  { key: "conleche", name: "con-leche", done: "2026-11-20T21:19:04Z", minutes: 3.25, threads: 64, independent: true },
  { key: "nanoda", name: "nanoda", done: "2026-11-20T19:05:45Z", minutes: 27.7, threads: 80, independent: true },
  { key: "conron", name: "con-ron --compare", done: "2026-11-21T23:02:33Z", minutes: 7.1, threads: 64, independent: true },
  { key: "lean", name: "Lean default kernel", done: "2026-11-22T18:44:18Z", minutes: 48 * 60 + 3, threads: 1, independent: false },
  { key: "paranoid", name: "Lean paranoid kernel", done: "2026-11-23T19:01:08Z", minutes: 72 * 60 + 20, threads: 1, independent: false },
  { key: "comparator", name: "lake comparator (end to end)", done: "2026-11-25T21:49:00Z", minutes: 122 * 60 + 45, threads: 1, independent: false },
]

/** Older computer-assisted proofs, for scale. */
export const HISTORY = [
  { key: "fourColour", year: 1976, name: "Four Colour Theorem", who: "Appel & Haken", size: "1,936 configurations checked by computer", sizeFa: "۱٬۹۳۶ پیکربندی، بررسی‌شده با کامپیوتر" },
  { key: "kepler", year: 2014, name: "Kepler conjecture (Flyspeck)", who: "Hales et al.", size: "Proof 1998; formal check finished 2014, published 2017", sizeFa: "اثبات ۱۹۹۸؛ وارسی صوری ۲۰۱۴، انتشار ۲۰۱۷" },
  { key: "pythagorean", year: 2016, name: "Boolean Pythagorean triples", who: "Heule, Kullmann & Marek", size: "About 200 TB proof; ~2 days on 800 cores", sizeFa: "اثباتی حدود ۲۰۰ ترابایت؛ حدود دو روز روی ۸۰۰ هسته" },
  { key: "riemann", year: 2026, name: "Riemann Hypothesis (Lean)", who: "Alpöge, with Claude", size: "17.4M lines; 61.6 GB export", sizeFa: "۱۷٫۴ میلیون خط؛ خروجی ۶۱٫۶ گیگابایتی" },
] as const

/** Riemann posed it in 1859. */
export const POSED = 1859
export const PROVED = 2026

/** Lattice degrees used by the NIST-standardised schemes (Trail of Bits, 1 Dec 2026). */
export const DEPLOYED_DEGREES = [256, 512, 1024] as const

export type Verdict = "verified" | "context" | "wrong" | "opinion" | "unverified"
export const VERDICTS: Verdict[] = ["verified", "context", "wrong", "opinion", "unverified"]

/** The column's claims, in order; the copy carries the wording and the reasons. */
export const CLAIMS: { key: string; verdict: Verdict }[] = [
  { key: "proved", verdict: "context" },
  { key: "lines", verdict: "context" },
  { key: "oneDay", verdict: "context" },
  { key: "years167", verdict: "verified" },
  { key: "encryption", verdict: "context" },
  { key: "thousand", verdict: "opinion" },
  { key: "billion", verdict: "context" },
  { key: "wangQuote1", verdict: "verified" },
  { key: "wangQuote2", verdict: "unverified" },
  { key: "hermeneutics", verdict: "context" },
  { key: "transistors", verdict: "wrong" },
  { key: "nvidia", verdict: "opinion" },
  { key: "protein", verdict: "verified" },
  { key: "fusion", verdict: "context" },
]

export const verdictCount = (v: Verdict) => CLAIMS.filter((c) => c.verdict === v).length
