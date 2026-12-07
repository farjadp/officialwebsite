// ============================================================================
// File Path: src/lib/reports.ts
// Why: The register of published reports, for /reports and /fa/reports.
//      A plain data module (no React) so the sitemap, the nav and the route
//      pages can all read it. Every report exists in both locales.
//
//      To publish a report: add an entry here, add its component to
//      components/v3/reports/registry.tsx under the same slug. The index,
//      both routes, the sitemap and the language switcher pick it up.
//
//      Scheduled release: a report whose `published` day is still ahead (in
//      Toronto) is in the register but not live. getReport, liveReports and
//      reportsByDate hide it, so its page 404s and nothing lists it. The
//      report routes, the index, the sitemap and the OG cards revalidate
//      hourly, so it appears on its own within the hour after midnight on
//      its day, with no new deploy.
// ============================================================================

import type { Locale } from "@/lib/nav"

export type ReportMeta = {
  slug: string
  /** Running number shown on the index: 01, 02, … */
  number: number
  /** Publication date, ISO. */
  published: string
  /** Date the figures were taken, ISO. */
  dataAsOf: string
  /** Set when a published report is corrected, so lastmod and dateModified move. */
  updated?: string
  readMinutes: number
  /** The one number the report is about, shown large on the index. */
  figure: string
  /** The Persian figure, when a digit swap of `figure` would read badly ("۵۰۰M"). */
  figureFa?: string
  copy: Record<Locale, { title: string; tagline: string; summary: string; topic: string; figureLabel: string }>
}

export const REPORTS: ReportMeta[] = [
  {
    slug: "eight-stocks-twenty-economies",
    number: 1,
    published: "2026-09-27",
    dataAsOf: "2026-09-25",
    readMinutes: 6,
    figure: "$25.7T",
    copy: {
      en: {
        title: "Eight Stocks, Twenty Economies",
        tagline: "Where does America stand?",
        summary:
          "Eight US tech companies are worth $25.7 trillion. Put that number next to Europe's economies and see what it says about capital, AI and expectations.",
        topic: "AI economy",
        figureLabel: "8 companies, one market value",
      },
      fa: {
        title: "آمریکا کجای دنیا ایستاده؟",
        tagline: "۸ سهم، ۲۰ اقتصاد",
        summary:
          "ارزش بازار ۸ شرکت تکنولوژی آمریکایی ۲۵٫۷ تریلیون دلار است؛ بیشتر از GDP سالانه‌ی کل اتحادیه‌ی اروپا. این عدد کنار اقتصاد ۲۰ کشور اروپایی.",
        topic: "اقتصاد هوش مصنوعی",
        figureLabel: "۸ شرکت، یک ارزش بازار",
      },
    },
  },
  {
    slug: "deep-time-pain",
    number: 2,
    published: "2026-10-03",
    dataAsOf: "2026-10-03",
    updated: "2026-10-04",
    readMinutes: 10,
    figure: "500M",
    figureFa: "۵۰۰",
    copy: {
      en: {
        title: "A Body That Postpones Pain",
        tagline: "500 million years of the stress response",
        summary:
          "The vertebrate stress axis is more than 500 million years old, and lampreys still run a version of it. Fossils of people who lived for years after crushing injuries point to something more.",
        topic: "Evolutionary biology",
        figureLabel: "years, at least, of the vertebrate stress axis",
      },
      fa: {
        title: "بدنی که درد را عقب می‌اندازد",
        tagline: "۵۰۰ میلیون سال واکنش استرس",
        summary:
          "محور استرس مهره‌داران بیش از ۵۰۰ میلیون سال قدمت دارد و لامپری‌ها هنوز نسخه‌ای از آن را دارند. فسیل انسان‌تبارهایی که سال‌ها با آسیب سنگین زنده ماندند، چیز بیشتری می‌گوید.",
        topic: "زیست‌شناسی تکاملی",
        figureLabel: "میلیون سال، دست‌کم؛ قدمت محور استرس مهره‌داران",
      },
    },
  },
  {
    slug: "starlink-direct-to-cell-iran",
    number: 3,
    published: "2026-10-04",
    dataAsOf: "2026-10-04",
    readMinutes: 12,
    figure: "0",
    // "۰" is a dot in Persian type and reads as nothing at display size.
    figureFa: "صفر",
    copy: {
      en: {
        title: "Starlink on an Ordinary Phone in Iran?",
        tagline: "What is real today",
        summary:
          "Starlink Direct to Cell is real and live in several countries. Connecting an ordinary phone to it from inside Iran today is not. The capacity, the jamming and the agreements explain why.",
        topic: "Telecom",
        figureLabel: "public Direct to Cell services announced for Iran",
      },
      fa: {
        title: "استارلینک روی گوشی معمولی در ایران؟",
        tagline: "آنچه امروز واقعی است",
        summary:
          "Direct to Cell استارلینک واقعی است و در چند کشور فعال؛ اما وصل شدن با گوشی معمولی از داخل ایران، امروز واقعیت ندارد. ظرفیت، پارازیت و توافق‌ها می‌گویند چرا.",
        topic: "مخابرات",
        figureLabel: "سرویس عمومی Direct to Cell اعلام‌شده برای ایران",
      },
    },
  },
  {
    slug: "imessage-hidden-sms-cost",
    number: 4,
    published: "2026-10-11",
    dataAsOf: "2026-10-11",
    readMinutes: 9,
    figure: "1",
    figureFa: "۱",
    copy: {
      en: {
        title: "The Hidden Cost of iMessage on an Iranian Phone Bill",
        tagline: "A fact-check",
        summary:
          "The charges are real, but iMessage is not being read or billed per message. An iPhone sends a hidden SMS to Apple to register the number, and retries it when activation fails. What the operator sees, what it doesn't, and the fix.",
        topic: "Telecom",
        figureLabel: "hidden text message per activation attempt",
      },
      fa: {
        title: "هزینه‌ی پنهان iMessage در قبض همراه اول",
        tagline: "راستی‌آزمایی",
        summary:
          "هزینه واقعی است، اما iMessage نه خوانده می‌شود و نه پیام‌به‌پیام فاکتور. آیفون برای ثبت شماره یک پیامک پنهان به اپل می‌فرستد و با هر شکست دوباره. اپراتور چه می‌بیند، چه نمی‌بیند، و راه‌حل.",
        topic: "مخابرات",
        figureLabel: "پیامک پنهان در هر تلاش برای فعال‌سازی",
      },
    },
  },
  {
    slug: "international-migrants-304-million",
    number: 5,
    published: "2026-10-15",
    dataAsOf: "2024-07-01",
    readMinutes: 11,
    figure: "304M",
    figureFa: "۳۰۴",
    copy: {
      en: {
        title: "Where the World's Migrants Live",
        tagline: "304 million, and a share that barely moved",
        summary:
          "The number of international migrants nearly doubled between 1990 and 2024, yet they are still under 4% of humanity. UN data on 233 countries, a ranking that flips, a country explorer and a four-level guessing game.",
        topic: "Migration",
        figureLabel: "international migrants, mid-2024",
      },
      fa: {
        title: "مهاجران جهان کجا زندگی می‌کنند",
        tagline: "۳۰۴ میلیون نفر، و سهمی که آهسته بالا رفت",
        summary:
          "تعداد مهاجران بین‌المللی از ۱۹۹۰ تا ۲۰۲۴ تقریباً دو برابر شد، اما هنوز کمتر از ۴ درصد جمعیت جهان‌اند. داده‌ی سازمان ملل درباره‌ی ۲۳۳ کشور، رتبه‌بندی‌ای که وارونه می‌شود، جست‌وجوی کشور و یک بازی چهارمرحله‌ای.",
        topic: "مهاجرت",
        figureLabel: "میلیون مهاجر بین‌المللی",
      },
    },
  },
  {
    slug: "siege-of-vienna-1683-scarce-resources",
    number: 6,
    published: "2026-10-25",
    dataAsOf: "2026-10-25",
    readMinutes: 12,
    figure: "60",
    figureFa: "۶۰",
    copy: {
      en: {
        title: "300,000 Against 12,000?",
        tagline: "The Siege of Vienna and the law of scarce resources",
        summary:
          "In 1683 the largest Ottoman army in decades failed before Vienna. The famous numbers are wrong, and the lesson gets stronger once they are fixed: power is effective resources, not total ones. Play the Grand Vizier's five decisions.",
        topic: "Strategic thinking",
        figureLabel: "days a small garrison bought, and that was enough",
      },
      fa: {
        title: "۳۰۰ هزار در برابر ۱۲ هزار؟",
        tagline: "محاصره‌ی وین و قانون منابع کمیاب",
        summary:
          "در ۱۶۸۳ بزرگ‌ترین ارتش عثمانی در دهه‌ها پشت دیوارهای وین شکست خورد. عددهای مشهور غلط‌اند و با اصلاحشان درس قوی‌تر می‌شود: قدرت یعنی منابع مؤثر، نه منابع کل. جای صدراعظم بنشین و پنج تصمیمش را بگیر.",
        topic: "تفکر استراتژیک",
        figureLabel: "روزی که یک پادگان کوچک خرید، و همین کافی بود",
      },
    },
  },
  {
    slug: "startup-ecosystems-2026-concentration",
    number: 7,
    published: "2026-11-04",
    dataAsOf: "2026-11-04",
    readMinutes: 12,
    figure: "86%",
    figureFa: "۸۶٪",
    copy: {
      en: {
        title: "Concentration, Not Diversification",
        tagline: "What the 2026 startup reports really say",
        summary:
          "The 2026 StartupBlink and Startup Genome reports are read as a redrawn startup map. Checked line by line, they show the opposite: late-stage up 17%, Series A up 2%, half of late-stage money in AI and 86% of that in North America.",
        topic: "Startup ecosystems",
        figureLabel: "of late-stage AI-native funding went to North America",
      },
      fa: {
        title: "تمرکز، نه پراکندگی",
        tagline: "گزارش‌های استارتاپی ۲۰۲۶ واقعاً چه می‌گویند",
        summary:
          "گزارش‌های ۲۰۲۶ استارتاپ‌بلینک و استارتاپ ژنوم را نشانه‌ی نقشه‌ای تازه می‌خوانند. اگر خط‌به‌خط چک شوند، برعکسش را می‌گویند: مرحله‌ی رشد +۱۷٪، سری A +۲٪، نیمی از پول مرحله‌ی رشد در هوش مصنوعی و ۸۶٪ آن در آمریکای شمالی.",
        topic: "اکوسیستم استارتاپی",
        figureLabel: "از سرمایه‌ی مرحله‌ی رشد شرکت‌های هوش مصنوعی به آمریکای شمالی رفت",
      },
    },
  },
  {
    slug: "undecided-fifth-2026-midterms",
    number: 8,
    published: "2026-11-10",
    dataAsOf: "2026-10-08",
    readMinutes: 12,
    figure: "20%",
    figureFa: "۲۰٪",
    copy: {
      en: {
        title: "The Undecided Fifth",
        tagline: "What Pew's last big poll before the 2026 midterms really measured",
        summary:
          "Pew's last major pre-midterm survey gave Democratic House candidates 44% to 36% among registered voters. The eight points made the headline. The fifth who had not picked either party, and where they sat, told the more precise story.",
        topic: "U.S. elections",
        figureLabel: "of registered voters chose another candidate or were not sure, a month out",
      },
      fa: {
        title: "یک‌پنجم مردد",
        tagline: "آخرین نظرسنجی بزرگ پیو پیش از میان‌دوره‌ای ۲۰۲۶ واقعاً چه سنجید",
        summary:
          "آخرین نظرسنجی بزرگ پیو پیش از انتخابات میان‌دوره‌ای به نامزدهای دموکرات مجلس ۴۴٪ در برابر ۳۶٪ داد. تیتر همان هشت امتیاز بود. اما یک‌پنجمی که هیچ‌کدام از دو حزب را انتخاب نکرده بودند، و جایی که نشسته بودند، روایت دقیق‌تری می‌گفت.",
        topic: "انتخابات آمریکا",
        figureLabel: "یک ماه مانده، هیچ‌کدام از دو حزب را انتخاب نکرده بودند",
      },
    },
  },
  {
    slug: "language-energy-divide-179x",
    number: 9,
    published: "2026-11-15",
    dataAsOf: "2026-10-24",
    readMinutes: 11,
    figure: "179×",
    figureFa: "۱۷۹×",
    copy: {
      en: {
        title: "The Language Tax",
        tagline: "Same question, up to 179× the energy — and where Persian sits",
        summary:
          "An EMNLP 2026 study measured the electricity a language model uses to answer the same questions in 122 languages. Pashto took 179 times as much as English, for worse answers. Persian costs about four times English. Pick your language and see its bill.",
        topic: "AI and energy",
        figureLabel: "the energy to answer the same 900 questions in Pashto as in English",
      },
      fa: {
        title: "مالیات زبان",
        tagline: "یک سؤال، تا ۱۷۹ برابر انرژی؛ و فارسی کجای این صف است",
        summary:
          "پژوهشی در EMNLP 2026 برقی را که یک مدل زبانی برای جواب دادن به همان سؤال‌ها در ۱۲۲ زبان مصرف می‌کند اندازه گرفت. پشتو ۱۷۹ برابر انگلیسی برد، با جواب‌های بدتر. فارسی حدود چهار برابر انگلیسی است. زبانت را انتخاب کن و قبضش را ببین.",
        topic: "هوش مصنوعی و انرژی",
        figureLabel: "انرژیِ جواب به همان ۹۰۰ سؤال به پشتو، در برابر انگلیسی",
      },
    },
  },
  {
    slug: "synthetic-shopper-ai-surveys",
    number: 10,
    published: "2026-11-23",
    dataAsOf: "2025-10-27",
    readMinutes: 11,
    figure: "90%",
    figureFa: "۹۰٪",
    copy: {
      en: {
        title: "The Synthetic Shopper",
        tagline: "Can AI stand in for a consumer panel? What one preprint found, and what it did not",
        summary:
          "Asked for a 1–5 rating, AI shoppers answer 3. Asked in words, with their answers mapped by meaning, they reached about 90% of the agreement a repeat human panel reaches on 57 real product concepts — with caveats. A preprint by PyMC Labs and Colgate-Palmolive, read carefully.",
        topic: "AI and market research",
        figureLabel: "of the agreement a repeat human survey reaches, recovered by AI shoppers",
      },
      fa: {
        title: "خریدار مصنوعی",
        tagline: "آیا هوش مصنوعی جای پنل مصرف‌کننده را می‌گیرد؟",
        summary:
          "اگر از خریداران هوش مصنوعی نمره‌ی ۱ تا ۵ بخواهی، ۳ می‌گویند. اگر با کلمات جواب بدهند و جوابشان از روی معنا به نمره تبدیل شود، روی ۵۷ ایده‌ی واقعی محصول به حدود ۹۰٪ توافقی می‌رسند که یک پنل انسانی تکراری به آن می‌رسد؛ با چند شرط مهم. پیش‌انتشاری از PyMC Labs و کلگیت-پامولیو، با دقت خوانده‌شده.",
        topic: "هوش مصنوعی و تحقیقات بازار",
        figureLabel: "از توافقی که یک نظرسنجی تکراری انسانی به آن می‌رسد",
      },
    },
  },
  {
    slug: "gen-z-unbound-politics",
    number: 11,
    published: "2026-11-23",
    dataAsOf: "2026-04-26",
    readMinutes: 9,
    figure: "2%",
    figureFa: "۲٪",
    copy: {
      en: {
        title: "Eight in a Hundred, and Two",
        tagline: "Gen Z's politics come unbundled",
        summary:
          "Per hundred Boomers in the US, UK, France and Germany, about eight hold strong right-wing views across the board; per hundred Gen Z, two. A survey with 51,929 responses finds young people's views less bundled and less polarised, mostly on the right.",
        topic: "Society and politics",
        figureLabel: "of Gen Z hold strong right-wing views across the board (Boomers: 8%)",
      },
      fa: {
        title: "هشت از صد، و دو",
        tagline: "سیاست نسل زد از بسته درآمده",
        summary:
          "از هر صد بومر در آمریکا، بریتانیا، فرانسه و آلمان حدود هشت نفر تقریباً در همه‌چیز راستِ پررنگ‌اند؛ از هر صد نفر از نسل زد، دو نفر. نظرسنجی‌ای با ۵۱٬۹۲۹ پاسخ نشان می‌دهد نظرهای جوان‌ها کمتر به هم بسته و کمتر قطبی است، بیشتر در سمت راست.",
        topic: "جامعه و سیاست",
        figureLabel: "از نسل زد در همه‌چیز راست پررنگ‌اند؛ بومرها ۸٪",
      },
    },
  },
  {
    slug: "gen-z-four-countries-one-generation",
    number: 12,
    published: "2026-11-26",
    dataAsOf: "2026-04-26",
    readMinutes: 8,
    figure: "4 vs 11",
    figureFa: "۴",
    copy: {
      en: {
        title: "One Generation, Four Countries",
        tagline: "Young people now think alike across borders",
        summary:
          "Among Boomers, the US, UK, France and Germany hold recognisably national sets of views. Among Gen Z, the share taking each side differs between the four countries by about 4 points per question, against 11 for Boomers, and 46% of the celebrities they name are known in all four.",
        topic: "Society and culture",
        figureLabel: "points between the four countries per policy question, Gen Z vs Boomers",
      },
      fa: {
        title: "یک نسل، چهار کشور",
        tagline: "جوان‌ها حالا فراتر از مرزها شبیه هم فکر می‌کنند",
        summary:
          "میان بومرها، آمریکا، بریتانیا، فرانسه و آلمان هر کدام مجموعه‌ی نظرِ ملیِ قابل تشخیصی دارند. میان نسل زد، سهمِ هر طرفِ هر پرسش بین این چهار کشور حدود ۴ امتیاز فرق دارد، در برابر ۱۱ امتیاز میان بومرها، و ۴۶٪ سلبریتی‌هایی که نام می‌برند در هر چهار کشور شناخته‌شده‌اند.",
        topic: "جامعه و فرهنگ",
        figureLabel: "امتیاز اختلاف چهار کشور در هر پرسش سیاستی برای نسل زد؛ بومرها ۱۱",
      },
    },
  },
  {
    slug: "gen-z-trust-you-can-check",
    number: 13,
    published: "2026-11-29",
    dataAsOf: "2026-04-26",
    readMinutes: 9,
    figure: "87%",
    figureFa: "۸۷٪",
    copy: {
      en: {
        title: "Trust You Can Check",
        tagline: "What still earns trust",
        summary:
          "Every generation in four countries says its trust in institutions has fallen, politicians most. What holds up is trust people can check for themselves: 87% trust their own doctor. The survey's best explanation is the end of national broadcast culture, and it says plainly that this is not yet a finding.",
        topic: "Trust and media",
        figureLabel: "trust their own doctor a lot or completely",
      },
      fa: {
        title: "اعتمادی که بشود وارسی‌اش کرد",
        tagline: "چه چیزی هنوز اعتماد می‌خرد",
        summary:
          "همه‌ی نسل‌ها در چهار کشور می‌گویند اعتمادشان به نهادها کم شده، بیشتر از همه به سیاستمدارها. آنچه سر پا مانده اعتمادی است که آدم‌ها خودشان می‌توانند وارسی کنند: ۸۷٪ به پزشک خودشان اعتماد دارند. بهترین توضیحِ گزارش، پایانِ فرهنگِ پخشِ ملی است، و صریح می‌گوید این هنوز یافته نیست.",
        topic: "اعتماد و رسانه",
        figureLabel: "به پزشک خودشان زیاد یا کاملاً اعتماد دارند",
      },
    },
  },
  {
    slug: "riemann-proof-checked-not-understood",
    number: 14,
    published: "2026-12-07",
    dataAsOf: "2026-12-07",
    readMinutes: 9,
    figure: "17.4M",
    figureFa: "۱۷٫۴ میلیون",
    copy: {
      en: {
        title: "Checked, Not Understood",
        tagline: "The Riemann proof and the age of “post-comprehensible AI”",
        summary:
          "Axios says AI now makes discoveries almost nobody can follow, and points to a Claude-assisted proof of the Riemann Hypothesis. The record is more precise: the 17.4-million-line Lean proof was certified in a day and checked by independent kernels within a week, while human understanding has barely begun. Fourteen of the column's claims, checked.",
        topic: "AI and mathematics",
        figureLabel: "lines of Lean in the first proof, before a 113,000-line rewrite",
      },
      fa: {
        title: "وارسی‌شده، نه فهمیده‌شده",
        tagline: "اثبات ریمان و عصر «هوش مصنوعیِ فراتر از فهم»",
        summary:
          "Axios می‌گوید هوش مصنوعی حالا کشف‌هایی می‌کند که تقریباً کسی نمی‌تواند دنبالشان کند و به اثباتِ فرضیه‌ی ریمان با کمک Claude اشاره می‌کند. سوابق دقیق‌تر است: اثباتِ ۱۷٫۴ میلیون‌خطیِ Lean یک روزه تأیید شد و ظرف یک هفته هسته‌های مستقل وارسی‌اش کردند، در حالی که فهم انسانی تازه شروع شده. چهارده ادعای این یادداشت، وارسی‌شده.",
        topic: "هوش مصنوعی و ریاضیات",
        figureLabel: "خط کد Lean در اثبات اول، پیش از بازنویسیِ ۱۱۳ هزار خطی",
      },
    },
  },
]

/** Today's date in Toronto, ISO (YYYY-MM-DD): the day a scheduled report goes live. */
export function torontoToday(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Toronto", year: "numeric", month: "2-digit", day: "2-digit" }).format(now)
}

/** Whether a report's publication day has come. */
export function isLive(r: ReportMeta, now: Date = new Date()): boolean {
  // Local review of scheduled reports only; never set this on Vercel.
  if (process.env.REPORTS_PREVIEW_SCHEDULED === "1") return true
  return r.published <= torontoToday(now)
}

/** The reports a visitor may see today, in register order. */
export function liveReports(now: Date = new Date()): ReportMeta[] {
  return REPORTS.filter((r) => isLive(r, now))
}

/** A live report by slug; a scheduled one is treated as absent. */
export function getReport(slug: string, now: Date = new Date()): ReportMeta | undefined {
  const r = REPORTS.find((x) => x.slug === slug)
  return r && isLive(r, now) ? r : undefined
}

/** Any report in the register, live or scheduled (series navigation). */
export function findReport(slug: string): ReportMeta | undefined {
  return REPORTS.find((r) => r.slug === slug)
}

/** The day a report last changed: its correction date, else its publication. */
export function reportModified(r: ReportMeta): string {
  return r.updated ?? r.published
}

/** Live reports, newest first. */
export function reportsByDate(now: Date = new Date()): ReportMeta[] {
  return liveReports(now).sort((a, b) => b.published.localeCompare(a.published) || b.number - a.number)
}

export function formatReportDate(iso: string, locale: Locale): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString(locale === "fa" ? "fa-IR-u-ca-gregory" : "en-CA", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  })
}
