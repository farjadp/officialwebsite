// ============================================================================
// File Path: src/components/v3/reports/registry.tsx
// Why: Maps each report slug in lib/reports.ts to the component that renders
//      it. Kept apart from lib/reports.ts so the sitemap and nav can read the
//      metadata without importing React components.
// ============================================================================

import type { ReactNode } from "react"
import type { Locale } from "@/lib/nav"
import type { ReportMeta } from "@/lib/reports"
import { EightStocksReport } from "./eight-stocks/report"
import { DeepTimePainReport } from "./deep-time-pain/report"
import { DirectToCellReport } from "./direct-to-cell/report"
import { ImessageSmsReport } from "./imessage-sms/report"
import { MigrantStockReport } from "./migrant-stock/report"
import { Vienna1683Report } from "./vienna-1683/report"
import { StartupConcentrationReport } from "./startup-concentration/report"
import { UndecidedFifthReport } from "./undecided-fifth/report"
import { LanguageEnergyReport } from "./language-energy/report"
import { SyntheticConsumersReport } from "./synthetic-consumers/report"
import { GenZPart1Report } from "./gen-z-unbound/part1/report"
import { GenZPart2Report } from "./gen-z-unbound/part2/report"
import { GenZPart3Report } from "./gen-z-unbound/part3/report"
import { PostComprehensibleReport } from "./post-comprehensible/report"

export const REPORT_COMPONENTS: Record<string, (p: { locale: Locale; meta: ReportMeta }) => ReactNode> = {
  "eight-stocks-twenty-economies": EightStocksReport,
  "deep-time-pain": DeepTimePainReport,
  "starlink-direct-to-cell-iran": DirectToCellReport,
  "imessage-hidden-sms-cost": ImessageSmsReport,
  "international-migrants-304-million": MigrantStockReport,
  "siege-of-vienna-1683-scarce-resources": Vienna1683Report,
  "startup-ecosystems-2026-concentration": StartupConcentrationReport,
  "undecided-fifth-2026-midterms": UndecidedFifthReport,
  "language-energy-divide-179x": LanguageEnergyReport,
  "synthetic-shopper-ai-surveys": SyntheticConsumersReport,
  "gen-z-unbound-politics": GenZPart1Report,
  "gen-z-four-countries-one-generation": GenZPart2Report,
  "gen-z-trust-you-can-check": GenZPart3Report,
  "riemann-proof-checked-not-understood": PostComprehensibleReport,
}
