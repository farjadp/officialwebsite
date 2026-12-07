// ============================================================================
// File Path: src/components/v3/reports/post-comprehensible/report.tsx
// Why: Report 14, "Checked, Not Understood", for /reports/… and /fa/reports/….
//      Jim VandeHei's Axios column on "post-comprehensible AI" (7 Dec 2026),
//      read against the primary record: the Lean proof of the Riemann
//      Hypothesis and how it was checked, how it shrank, older computer
//      proofs, the encryption scare, and the column claim by claim. The
//      conflict of interest (made with Claude, about Claude) leads the page.
// Env / Identity: React Server Component
// ============================================================================

import Link from "next/link"
import type { ReactNode } from "react"
import { Check } from "lucide-react"
import type { Locale } from "@/lib/nav"
import { localePath } from "@/lib/nav"
import { formatReportDate, type ReportMeta } from "@/lib/reports"
import { Beam, Card, Headline, Kicker, Lead, Reveal, Spotlight, V3Button, V3Page } from "@/components/v3/kit"
import { ReadingProgress } from "@/components/v3/reading-progress"
import { ReportColophon } from "../colophon"
import { Photo } from "../photo"
import { reportJsonLd } from "../report-route"
import { COPY, SOURCES } from "./copy"
import { MedalCase } from "./medals"
import { PHOTOS } from "./photos"
import { CheckClock, ClaimChecker, ProofHistory, ShrinkBars } from "./widgets"

const WRAP = "mx-auto w-full max-w-[1280px] px-5 md:px-10 lg:px-14"
const FA = "۰۱۲۳۴۵۶۷۸۹"
const LATIN = "font-(family-name:--font-instrument)! **:font-(family-name:--font-instrument)!"
const KPI_TONE = ["text-v3-bone", "text-v3-light", "text-v3-bone", "text-v3-light"]

function Block({ id, kicker, title, lead, children, tone }: { id?: string; kicker: string; title: string; lead?: string; children?: ReactNode; tone?: "beam" }) {
  return (
    <section id={id} className="relative isolate overflow-hidden border-b border-v3-line/70">
      {tone === "beam" && <Beam className="[animation-delay:-6s]" />}
      <div className={`${WRAP} py-20 md:py-28`}>
        <Reveal className="mb-12 flex flex-col gap-4 md:mb-16">
          <Kicker>{kicker}</Kicker>
          <Headline className="max-w-4xl">{title}</Headline>
          {lead && <Lead className="mt-2">{lead}</Lead>}
        </Reveal>
        {children}
      </div>
    </section>
  )
}

function Prose({ paras }: { paras: string[] }) {
  return (
    <div className="flex max-w-3xl flex-col gap-5">
      {paras.map((p) => (
        <Reveal key={p}>
          <p className="text-lg leading-relaxed text-v3-soft rtl:leading-loose">{p}</p>
        </Reveal>
      ))}
    </div>
  )
}

export function PostComprehensibleReport({ locale, meta }: { locale: Locale; meta: ReportMeta }) {
  const c = COPY[locale]
  const m = meta.copy[locale]
  const fa = locale === "fa"
  const digits = (s: string) => (fa ? s.replace(/\d/g, (x) => FA[Number(x)]) : s)
  const minutes = fa ? `${digits(String(meta.readMinutes))} دقیقه مطالعه` : `${meta.readMinutes} min read`

  const jsonLd = reportJsonLd({
    locale,
    slug: meta.slug,
    mentions: ["Axios", "Anthropic", "Lean FRO", "Mathlib", "Trail of Bits", "CISA"],
    citation: SOURCES,
    about: fa ? ["فرضیه‌ی ریمان", "اثبات صوری", "هوش مصنوعی", "رمزنگاری پساکوانتومی"] : ["Riemann Hypothesis", "Formal verification", "Artificial intelligence", "Post-quantum cryptography"],
  })

  return (
    <V3Page>
      {jsonLd.map((node, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(node) }} />
      ))}
      <ReadingProgress />
      <MedalCase locale={locale} />

      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <header className="relative isolate overflow-hidden border-b border-v3-line/70">
        <Beam />
        <Spotlight className="-z-10" />
        <div className={`${WRAP} flex flex-col gap-10 py-16 md:py-24`}>
          <Reveal immediate className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-v3-mute">
            <Link href={localePath(locale, "/reports")} className="text-v3-light hover:underline hover:underline-offset-4">
              {c.hero.kicker}
            </Link>
            <span aria-hidden>·</span>
            <span>{m.topic}</span>
            <span aria-hidden>·</span>
            <time dateTime={meta.published}>{formatReportDate(meta.published, locale)}</time>
            <span aria-hidden>·</span>
            <span>{minutes}</span>
          </Reveal>
          <Reveal immediate delay={0.06}>
            <Headline as="h1" size="hero" accent={<span className="mt-2 block">{m.tagline}</span>} className="max-w-5xl">
              {m.title}
            </Headline>
          </Reveal>
          <Reveal immediate delay={0.12} className="flex flex-col gap-3">
            <p className="max-w-3xl text-lg leading-relaxed text-v3-soft md:text-xl rtl:leading-loose">{c.hero.lead}</p>
            <p className="text-sm text-v3-mute">{c.hero.byline}</p>
            <p className="inline-flex self-start rounded-full border border-v3-light/50 px-3 py-1 text-xs text-v3-light">{c.hero.status}</p>
          </Reveal>
          <Reveal immediate delay={0.16} className="max-w-4xl">
            <Card tone="lit">
              <h2 className="font-v3-display text-xl text-v3-bone">{c.hero.coi.title}</h2>
              <p className="leading-relaxed text-v3-soft rtl:leading-loose">{c.hero.coi.body}</p>
            </Card>
          </Reveal>
          <Reveal immediate delay={0.2}>
            <Photo photo={PHOTOS.hero} locale={locale} ratio="21/8" priority sizes="100vw" />
          </Reveal>
          <Reveal immediate delay={0.24}>
            <dl className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
              {c.hero.kpis.map((k, i) => (
                <div key={k.l} className={`flex flex-col gap-1.5 rounded-2xl border p-4 md:p-5 ${i === 1 ? "border-v3-light/50 bg-v3-raise" : "border-v3-line/80"}`}>
                  <dt className="order-2 text-sm leading-snug text-v3-bone">{k.l}</dt>
                  <dd className={`order-1 font-v3-display text-3xl leading-none tabular-nums md:text-4xl ${KPI_TONE[i]}`}>{k.n}</dd>
                  <dd className="order-3 text-xs leading-relaxed text-v3-mute">{k.d}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <p className="text-sm text-v3-light">{c.hero.medals}</p>
        </div>
      </header>

      {/* ── 1. Size ──────────────────────────────────────────────────── */}
      <Block id="size" kicker={c.shrink.kicker} title={c.shrink.title} lead={c.shrink.lead} tone="beam">
        <ShrinkBars locale={locale} />
        <div className="mt-12">
          <Prose paras={c.shrink.body} />
        </div>
      </Block>

      {/* ── 2. Checking ──────────────────────────────────────────────── */}
      <Block id="checking" kicker={c.clock.kicker} title={c.clock.title} lead={c.clock.lead}>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <CheckClock locale={locale} />
          </div>
          <div className="lg:col-span-5">
            <Prose paras={c.clock.body} />
          </div>
        </div>
      </Block>

      {/* ── 3. History ───────────────────────────────────────────────── */}
      <Block id="history" kicker={c.history.kicker} title={c.history.title} lead={c.history.lead} tone="beam">
        <ProofHistory locale={locale} />
        <div className="mt-12">
          <Prose paras={c.history.body} />
        </div>
      </Block>

      {/* ── 4. Encryption ────────────────────────────────────────────── */}
      <Block id="encryption" kicker={c.crypto.kicker} title={c.crypto.title} lead={c.crypto.lead}>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <ol className="flex flex-col lg:col-span-7">
            {c.crypto.steps.map((s, i) => (
              <Reveal key={s.d} delay={i * 0.05}>
                <li className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-v3-line/60 py-4 last:border-b-0">
                  <span className="text-sm tabular-nums text-v3-light">{s.d}</span>
                  <span className="leading-relaxed text-v3-soft rtl:leading-loose">{s.t}</span>
                </li>
              </Reveal>
            ))}
            <p className="mt-4 text-xs leading-relaxed text-v3-mute rtl:leading-loose">{c.crypto.caption}</p>
          </ol>
          <div className="flex flex-col gap-8 lg:col-span-5">
            <Reveal>
              <Card tone="lit">
                <h3 className="font-v3-display text-2xl text-v3-bone">{c.crypto.verdictTitle}</h3>
                <p className="text-lg leading-relaxed text-v3-soft rtl:leading-loose">{c.crypto.verdict}</p>
              </Card>
            </Reveal>
            <Prose paras={c.crypto.body} />
          </div>
        </div>
      </Block>

      {/* ── 5. Claims ────────────────────────────────────────────────── */}
      <Block id="claims" kicker={c.claims.kicker} title={c.claims.title} lead={c.claims.lead} tone="beam">
        <ClaimChecker locale={locale} />
      </Block>

      {/* ── 6. Reading ───────────────────────────────────────────────── */}
      <Block id="reading" kicker={c.reading.kicker} title={c.reading.title} lead={c.reading.lead}>
        <ol className="grid gap-6 md:grid-cols-2">
          {c.reading.items.map((it, i) => (
            <Reveal key={it.t} delay={i * 0.05}>
              <li className="flex h-full flex-col gap-2 border-t-2 border-v3-light/60 pt-4">
                <span className="text-sm tabular-nums text-v3-light">{digits(String(i + 1).padStart(2, "0"))}</span>
                <h3 className="font-v3-display text-xl text-v3-bone">{it.t}</h3>
                <p className="leading-relaxed text-v3-soft rtl:leading-loose">{it.b}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </Block>

      {/* ── Cautions and sources ─────────────────────────────────────── */}
      <Block id="notes" kicker={c.notes.kicker} title={c.notes.title}>
        <div className="grid gap-14 lg:grid-cols-2">
          <ul className="flex flex-col">
            {c.notes.items.map((n) => (
              <li key={n.t} className="flex gap-3 border-b border-v3-line/60 py-4 last:border-b-0">
                <Check className="mt-1 h-4 w-4 shrink-0 text-v3-light" aria-hidden />
                <span className="flex flex-col gap-1">
                  <span className="text-v3-bone">{n.t}</span>
                  <span className="leading-relaxed text-v3-soft rtl:leading-loose">{n.b}</span>
                </span>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-3">
            <h3 className="text-sm text-v3-mute">{c.notes.sourcesTitle}</h3>
            <ol className={`flex list-decimal flex-col gap-2.5 ps-5 text-sm text-v3-soft marker:text-v3-mute ${LATIN}`} dir="ltr">
              {SOURCES.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="underline decoration-v3-line underline-offset-4 hover:text-v3-light hover:decoration-v3-light">
                    {s.label}
                  </a>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-sm leading-relaxed text-v3-mute rtl:leading-loose">{c.notes.credit}</p>
          </div>
        </div>
      </Block>

      <ReportColophon
        locale={locale}
        path={`/reports/${meta.slug}`}
        shareTitle={c.colophon.shareTitle}
        disclaimer={c.colophon.disclaimer}
        action={
          <V3Button href={localePath(locale, "/booking")} locale={locale}>
            {c.colophon.cta}
          </V3Button>
        }
      />
    </V3Page>
  )
}
