// ============================================================================
// File Path: src/components/v3/reports/post-comprehensible/photos.ts
// Why: The cover of report 14 — our own rendering, not a photograph: a
//      domain colouring of the Riemann zeta function for 8 ≤ t ≤ 52 and
//      −1 ≤ σ ≤ 2 (computed with mpmath), with the critical line σ = 1/2 and
//      its first ten non-trivial zeros circled. The script lives outside the
//      repo; the zeros are the standard published values.
// ============================================================================

import type { ReportPhoto } from "../photo"

export const PHOTOS = {
  hero: {
    src: "/images/reports/post-comprehensible/zeta-critical-line.webp",
    width: 2000,
    height: 762,
    alt: {
      en: "A gold-and-ink colour map of the Riemann zeta function, with a thin horizontal line across the middle and ten small circles on it where the function is zero",
      fa: "نقشه‌ی رنگیِ طلایی و تیره از تابع زتای ریمان، با خطی افقی و نازک در میانه و ده دایره‌ی کوچک روی آن، جایی که تابع صفر می‌شود",
    },
    caption: {
      en: "The Riemann zeta function between heights 8 and 52. Every circle is a zero, and every one sits on the critical line. The hypothesis says they all do; the Lean proof says it is so.",
      fa: "تابع زتای ریمان بین ارتفاع ۸ و ۵۲. هر دایره یک صفر است و همه روی خط بحرانی نشسته‌اند. فرضیه می‌گوید همه‌ی صفرها همین‌جایند؛ اثبات Lean می‌گوید همین‌طور است.",
    },
    credit: "Farjad, rendered with mpmath",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    sourceUrl: "https://mpmath.org/",
  },
} satisfies Record<string, ReportPhoto>
