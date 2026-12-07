"use client"

// ============================================================================
// File Path: src/components/v3/reports/post-comprehensible/widgets.tsx
// Why: The interactive figures of report 14: how the proof shrank (log
//      bars), how long each check took (linear/log), older computer proofs
//      for scale, and the column's fourteen claims filtered by verdict.
//      Server-rendered default states, reduced motion respected, v3 tokens
//      only (gold marks the point). Numeric axes stay left-to-right in
//      Persian. Each figure awards its badge the first time it is used.
// Env / Identity: Client Components (framer-motion)
// ============================================================================

import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { useState } from "react"
import type { Locale } from "@/lib/nav"
import { CHECKS, CLAIMS, HISTORY, PROOF_SIZE, VERDICTS, verdictCount, type ProofVersion, type Verdict } from "./data"
import { COPY } from "./copy"
import { medal } from "./medals"

const ARRIVE: [number, number, number, number] = [0.16, 1, 0.3, 1]
const FA = "۰۱۲۳۴۵۶۷۸۹"
const dg = (s: string, l: Locale) => (l === "fa" ? s.replace(/\d/g, (x) => FA[Number(x)]).replace(/\./g, "٫").replace(/,/g, "٬") : s)
const int = (v: number, l: Locale) => dg(Math.round(v).toLocaleString("en-US"), l)
const num = (v: number, l: Locale, dp = 0) => dg(v.toFixed(dp), l)

function Pill({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={on}
      onClick={onClick}
      className={`rounded-full border px-3.5 py-1.5 text-sm transition-colors ${on ? "border-v3-bone bg-v3-bone text-v3-ink" : "border-v3-line text-v3-soft hover:border-v3-light hover:text-v3-bone"}`}
    >
      {children}
    </button>
  )
}

function Frame({ children, caption }: { children: React.ReactNode; caption: string }) {
  return (
    <figure className="flex flex-col gap-6 rounded-3xl border border-v3-line bg-v3-raise/60 p-5 md:p-8">
      {children}
      <figcaption className="text-xs leading-relaxed text-v3-mute rtl:leading-loose">{caption}</figcaption>
    </figure>
  )
}

// ── 1. The proof shrinks ────────────────────────────────────────────────────

const VERSIONS: ProofVersion[] = ["original", "readable", "compact"]
const LOG_MIN = 4 // 10^4 lines
const LOG_MAX = Math.log10(PROOF_SIZE.original.lines)
const logPct = (v: number) => ((Math.log10(v) - LOG_MIN) / (LOG_MAX - LOG_MIN)) * 100

export function ShrinkBars({ locale }: { locale: Locale }) {
  const t = COPY[locale].shrink
  const reduce = useReducedMotion()
  const [v, setV] = useState<ProofVersion>("original")
  const p = PROOF_SIZE[v]
  const ratio = PROOF_SIZE.original.lines / p.lines
  return (
    <Frame caption={t.caption}>
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-sm text-v3-mute">{t.pick}</span>
        <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={t.pick}>
          {VERSIONS.map((k) => (
            <Pill key={k} on={v === k} onClick={() => (setV(k), medal("shrink"))}>
              {t.versions[k].t}
            </Pill>
          ))}
        </div>
      </div>
      <div className="grid gap-8 lg:grid-cols-[1fr_minmax(0,18rem)] lg:items-center">
        <ul className="flex flex-col gap-4" dir="ltr">
          {VERSIONS.map((k) => {
            const on = k === v
            return (
              <li key={k} className="flex flex-col gap-1">
                <span className={`text-sm ${on ? "text-v3-light" : "text-v3-soft"}`} dir={locale === "fa" ? "rtl" : "ltr"}>
                  {t.versions[k].t} · <span className="text-v3-mute">{t.versions[k].d}</span>
                </span>
                <span className="flex items-center gap-2">
                  <motion.span
                    initial={false}
                    animate={{ width: `${Math.max(logPct(PROOF_SIZE[k].lines), 2)}%` }}
                    transition={reduce ? { duration: 0 } : { duration: 0.6, ease: ARRIVE }}
                    className={`block h-5 rounded-sm transition-colors ${on ? "bg-v3-light" : "bg-v3-mute"}`}
                  />
                  <span className={`shrink-0 text-xs tabular-nums ${on ? "text-v3-light" : "text-v3-soft"}`}>{int(PROOF_SIZE[k].lines, locale)}</span>
                </span>
              </li>
            )
          })}
        </ul>
        <div className="flex flex-col gap-2 rounded-2xl border border-v3-light/40 bg-v3-light/5 p-5" aria-live="polite">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.p
              key={v}
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="font-v3-display text-5xl leading-none tabular-nums text-v3-light"
            >
              {int(p.lines, locale)}
            </motion.p>
          </AnimatePresence>
          <p className="text-sm text-v3-soft">
            {t.lines} · {int(p.files, locale)} {t.files}
          </p>
          <p className="text-sm text-v3-bone">{v === "original" ? t.pages(int(p.lines / 50, locale)) : t.times(num(ratio, locale, 0))}</p>
          {v !== "original" && <p className="text-xs text-v3-mute">{t.pages(int(p.lines / 50, locale))}</p>}
        </div>
      </div>
    </Frame>
  )
}

// ── 2. How long each check took ─────────────────────────────────────────────

const MAX_MIN = Math.max(...CHECKS.map((c) => c.minutes))
const CERT_MIN = 24 * 60 // "the next day": certification sits at about one day

export function CheckClock({ locale }: { locale: Locale }) {
  const t = COPY[locale].clock
  const reduce = useReducedMotion()
  const [log, setLog] = useState(false)
  const scale = (m: number) => (log ? (Math.log10(Math.max(m, 1)) / Math.log10(MAX_MIN)) * 100 : (m / MAX_MIN) * 100)
  const dur = (m: number) => (m < 60 ? t.minutes(num(m, locale, m < 10 ? 1 : 0)) : t.hours(num(m / 60, locale, m < 600 ? 1 : 0)))
  return (
    <Frame caption={t.caption}>
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-sm text-v3-mute">{t.scale}</span>
        <div className="flex gap-2" role="radiogroup" aria-label={t.scale}>
          <Pill on={!log} onClick={() => (setLog(false), medal("clock"))}>
            {t.linear}
          </Pill>
          <Pill on={log} onClick={() => (setLog(true), medal("clock"))}>
            {t.log}
          </Pill>
        </div>
      </div>
      <div className="relative flex flex-col gap-4" dir="ltr">
        <span
          className="pointer-events-none absolute inset-y-0 z-10 border-s-2 border-dashed border-v3-light/70"
          style={{ left: `${scale(CERT_MIN)}%` }}
          aria-hidden
        />
        {CHECKS.map((c) => (
          <div key={c.key} className="flex flex-col gap-1">
            <span className="flex flex-wrap items-baseline gap-x-2 text-sm text-v3-bone">
              <span>{c.name}</span>
              {c.independent && <span className="rounded-full border border-v3-light/50 px-2 text-[10px] text-v3-light" dir={locale === "fa" ? "rtl" : "ltr"}>{t.independentTag}</span>}
              <span className="text-xs text-v3-mute" dir={locale === "fa" ? "rtl" : "ltr"}>
                {c.threads === 1 ? t.single : c.threads ? t.threads(num(c.threads, locale)) : ""}
              </span>
            </span>
            <span className="flex items-center gap-2">
              <motion.span
                initial={false}
                animate={{ width: `${Math.max(scale(c.minutes), 0.6)}%` }}
                transition={reduce ? { duration: 0 } : { duration: 0.6, ease: ARRIVE }}
                className={`block h-3.5 rounded-sm ${c.minutes > CERT_MIN ? "bg-v3-mute" : "bg-v3-light"}`}
              />
              <span className="shrink-0 text-xs tabular-nums text-v3-soft" dir={locale === "fa" ? "rtl" : "ltr"}>
                {dur(c.minutes)}
              </span>
            </span>
          </div>
        ))}
      </div>
      <p className="text-xs text-v3-light">↑ {t.certified}</p>
    </Frame>
  )
}

// ── 3. Older computer proofs ────────────────────────────────────────────────

export function ProofHistory({ locale }: { locale: Locale }) {
  const t = COPY[locale].history
  const reduce = useReducedMotion()
  const [k, setK] = useState<string>("riemann")
  const item = HISTORY.find((h) => h.key === k)!
  const span = HISTORY[HISTORY.length - 1].year - HISTORY[0].year
  return (
    <Frame caption={t.caption}>
      <div className="relative h-16" dir="ltr">
        <span className="absolute inset-x-0 top-1/2 h-px bg-v3-line" aria-hidden />
        {HISTORY.map((h) => {
          const x = ((h.year - HISTORY[0].year) / span) * 92 + 4
          const on = h.key === k
          return (
            <button
              key={h.key}
              type="button"
              onClick={() => (setK(h.key), medal("history"))}
              aria-pressed={on}
              className="absolute top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1"
              style={{ left: `${x}%` }}
            >
              <span className={`h-5 w-5 rounded-full border-2 transition-colors ${on ? "border-v3-light bg-v3-light" : "border-v3-mute bg-v3-ink hover:border-v3-light"}`} />
              <span className={`text-xs tabular-nums ${on ? "text-v3-light" : "text-v3-mute"}`}>{dg(String(h.year), locale)}</span>
            </button>
          )
        })}
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={k}
          initial={reduce ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: ARRIVE }}
          className="flex flex-col gap-2"
        >
          <h3 className="font-v3-display text-2xl text-v3-bone" dir="ltr">
            {item.name}
          </h3>
          <p className="text-sm text-v3-mute">
            <span dir="ltr">{item.who}</span> · {locale === "fa" ? item.sizeFa : item.size}
          </p>
          <p className="max-w-2xl leading-relaxed text-v3-soft rtl:leading-loose">
            <span className="text-v3-light">{t.understood}: </span>
            {t.items[k]}
          </p>
        </motion.div>
      </AnimatePresence>
    </Frame>
  )
}

// ── 4. The column, claim by claim ───────────────────────────────────────────

const TONE: Record<Verdict, string> = {
  verified: "border-v3-light text-v3-light",
  context: "border-v3-bone/60 text-v3-bone",
  wrong: "border-v3-rep text-v3-rep",
  opinion: "border-v3-mute text-v3-mute",
  unverified: "border-dashed border-v3-mute text-v3-mute",
}

export function ClaimChecker({ locale }: { locale: Locale }) {
  const t = COPY[locale].claims
  const [f, setF] = useState<Verdict | "all">("all")
  const shown = CLAIMS.filter((c) => f === "all" || c.verdict === f)
  const pick = (v: Verdict | "all") => {
    setF(v)
    medal("claims")
  }
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={t.title}>
        <Pill on={f === "all"} onClick={() => pick("all")}>
          {t.all} · {num(CLAIMS.length, locale)}
        </Pill>
        {VERDICTS.map((v) => (
          <Pill key={v} on={f === v} onClick={() => pick(v)}>
            {t.verdicts[v]} · {num(verdictCount(v), locale)}
          </Pill>
        ))}
      </div>
      <p className="text-sm text-v3-mute" aria-live="polite">
        {t.tally(num(shown.length, locale), num(CLAIMS.length, locale))}
      </p>
      <motion.ul layout className="grid gap-4 md:grid-cols-2">
        <AnimatePresence initial={false}>
          {shown.map((c) => (
            <motion.li
              key={c.key}
              layout
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.25, ease: ARRIVE }}
              className="flex flex-col gap-3 rounded-2xl border border-v3-line bg-v3-raise/60 p-5"
            >
              <span className={`self-start rounded-full border px-2.5 py-0.5 text-xs ${TONE[c.verdict]}`}>{t.verdicts[c.verdict]}</span>
              <p className="font-v3-display text-lg leading-snug text-v3-bone">{t.items[c.key].c}</p>
              <p className="text-sm leading-relaxed text-v3-soft rtl:leading-loose">{t.items[c.key].r}</p>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </div>
  )
}
