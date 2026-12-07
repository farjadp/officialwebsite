// ============================================================================
// File Path: src/components/v3/reports/post-comprehensible/copy.ts
// Why: Every word of report 14 in both locales. A reading of Jim VandeHei's
//      Axios column (7 Dec 2026) against the primary record: the Lean FRO /
//      Mathlib certification, Andrew Sutherland's verification pages, Trail
//      of Bits and the ONCD/NSA/CISA joint statement. The conflict of
//      interest (this report was researched and drawn with Claude, made by
//      Anthropic, whose model and staff are its subject) is stated first.
// ============================================================================

import type { Locale } from "@/lib/nav"
import type { ProofVersion, Verdict } from "./data"

export type MedalKey = "shrink" | "clock" | "history" | "claims"

const en = {
  hero: {
    kicker: "Reports",
    lead:
      "Axios says we have entered the age of “post-comprehensible AI”: machines now make discoveries almost nobody can follow. Its lead example is real. On 20 November a Claude-assisted proof of the Riemann Hypothesis was released, and within a day the Lean community certified it. But the record shows something more precise than “nobody understands it”: the proof was checked long before anyone understood it. That gap, checked but not understood, is the story.",
    byline: "Read and drawn by Farjad · Sources: Axios, Lean FRO, MIT (A. Sutherland), Trail of Bits, CISA",
    status: "Opinion column, checked against the primary record",
    coi: {
      title: "A conflict of interest, first",
      body:
        "This report was researched, fact-checked and drawn with Claude, which is made by Anthropic: the company whose model and mathematician are at the centre of the story. Every verdict below rests on sources outside Anthropic, and they are linked. Read it with that in mind.",
    },
    kpis: [
      { n: "17.4M", l: "lines of Lean in the first proof", d: "175,187 files, released 20 Nov 2026." },
      { n: "113K", l: "lines in the compact rewrite, five days later", d: "Same five theorems, 154 times shorter." },
      { n: "122 h", l: "for the slowest end-to-end check", d: "Certified after one day; all checks done by 27 Nov." },
      { n: "0", l: "human referees so far", d: "No journal, no Clay Institute ruling yet." },
    ],
    medals: "Four figures below are interactive. Each one you try adds a badge, bottom corner.",
  },
  shrink: {
    kicker: "01 · The size",
    title: "Seventeen million lines, then a hundred thousand",
    lead: "Axios calls the proof “a mind-bending 17 million lines of code”. That was true for five days. When the column ran, a rewrite proving the same theorems in about 113,000 lines had been public for twelve.",
    pick: "Version",
    versions: {
      original: { t: "Original", d: "Levent Alpöge, 20 Nov" },
      readable: { t: "Readable rewrite", d: "Luke Sernau and others, 25 Nov" },
      compact: { t: "Compact rewrite", d: "Same team, 25 Nov" },
    } as Record<ProofVersion, { t: string; d: string }>,
    lines: "lines of Lean",
    files: "files",
    times: (x: string) => `${x}× shorter than the original`,
    pages: (p: string) => `≈ ${p} printed pages at 50 lines a page`,
    caption:
      "Lines of the .lean source, blank lines included; the original has no comments. All three prove the same five theorems: the Riemann Hypothesis in Mathlib's wording, and the Generalized Riemann Hypothesis for Dirichlet L-functions. Source: A. Sutherland, MIT, verification pages (updated 27 Nov 2026). Bars on a log scale.",
    body: [
      "A proof this long is not a proof anyone reads. It is a proof a machine checks. The short rewrites matter because they are the first step from checked to understood: a person can at least walk through a hundred thousand lines.",
      "The scope is narrower than the headline, too. What was proved is the Riemann Hypothesis and its generalisation to Dirichlet L-functions. Other families of L-functions, which the full Generalized Riemann Hypothesis covers, were not part of it.",
    ],
  },
  clock: {
    kicker: "02 · The checking",
    title: "“Verified in a day” — by whom, and how fast?",
    lead: "Axios: “Machines verified it in a day.” The Lean FRO and the Mathlib Initiative did certify it the next day. Behind that certificate sit several independent checkers, and some took far longer than a day.",
    scale: "Scale",
    linear: "Hours",
    log: "Log scale",
    hours: (h: string) => `${h} h`,
    minutes: (m: string) => `${m} min`,
    threads: (n: string) => `${n} threads`,
    single: "one thread",
    independentTag: "independent kernel",
    certified: "One day: about when the Lean FRO and Mathlib certified it (21 Nov, 13:55 UTC)",
    caption:
      "Wall-clock time of each check of the original proof's 61.6 GB export (1,468,418 declarations), as logged by A. Sutherland (MIT; checks run with Claude Code). Independent kernels are written separately from Lean's own; con-leche comes with a formal proof that it cannot accept a false proof.",
    body: [
      "The checkers agree. Lean's own kernel, its “paranoid” build, and kernels written by other people in other languages all accept the proof, and two separate tools confirm that the theorem proved is exactly Mathlib's statement of the hypothesis, not something that only looks like it. That statement had been written and vetted by number theorists long before the proof existed.",
      "So the honest sentence is not “machines verified it in a day”. It is: people certified it in a day using fast independent checkers, and the slowest checks finished five days later. The caveat that remains is that all of this relies on Mathlib's definitions meaning what mathematicians intend.",
    ],
  },
  history: {
    kicker: "03 · Not new, but bigger",
    title: "Mathematics has trusted machines before",
    lead: "“No human fully grasps how it works” is new in scale, not in kind. Tap a proof.",
    understood: "Human understanding at the time",
    items: {
      fourColour: "Computers checked cases no person would check by hand. Mathematicians argued for years about whether that counted as a proof.",
      kepler: "Referees said they were “99% certain” and could go no further. A formal proof finished the job sixteen years later.",
      pythagorean: "A 200-terabyte certificate: true, checkable, and explaining nothing about why.",
      riemann: "A central open problem, with ideas found by a machine, checked in days. Human understanding is only starting.",
    } as Record<string, string>,
    caption: "Sources: Appel & Haken (1976); Hales et al., Forum of Mathematics, Pi (2017); Heule, Kullmann & Marek, SAT 2016 (arXiv:1605.00723); Lean FRO and Mathlib Initiative (2026).",
    body: [
      "What is new in 2026 is not that a machine checked a proof nobody can hold in their head. It is that the problem was the most famous open question in mathematics, that the key ideas came from the machine, and that it happened in public, with the checks logged hour by hour.",
    ],
  },
  crypto: {
    kicker: "04 · “Encryption confusion”",
    title: "The scare the column mentions but never explains",
    lead: "Axios cites “encryption confusion this past week” as proof we are already post-comprehensible. Here is what happened, in order.",
    steps: [
      { d: "28–29 Nov", t: "A rumour on X claims an AI lab has broken RSA-2048, the encryption behind much of the web. It spreads." },
      { d: "30 Nov", t: "Anthropic posts quantum algorithms for structured (module) lattices, the mathematics under the new post-quantum standards." },
      { d: "1 Dec", t: "Trail of Bits: the results are asymptotic. They need lattice degrees far larger than the 256, 512 or 1024 used in practice. Advice for anyone using ML-KEM, ML-DSA or FN-DSA: “Right now, do nothing.”" },
      { d: "2 Dec", t: "The White House cyber office, the NSA and CISA: recent advances “do not present an immediate and widespread threat”, but industry should “expeditiously upgrade”." },
    ],
    verdictTitle: "Was RSA broken?",
    verdict: "No. No official or expert source says so. The new work targets lattice schemes, in theory, at sizes nobody deploys.",
    caption: "Sources: Trail of Bits (1 Dec 2026); ONCD, NSA and CISA joint statement (2 Dec 2026). The rumour's origin is from press reports.",
    body: [
      "The confusion was real, but it was not caused by mathematics nobody can follow. It was caused by a rumour that moved faster than the experts who could check it. They did check it, within days. That is the pattern of this whole story: the bottleneck is not understanding, it is how fast the people who can check are heard.",
    ],
  },
  claims: {
    kicker: "05 · The column, claim by claim",
    title: "Fourteen claims, checked",
    lead: "Filter by verdict. Each card gives the column's claim and what the record shows.",
    all: "All",
    verdicts: { verified: "Verified", context: "True, needs context", wrong: "Wrong", opinion: "The author's view", unverified: "Can't verify" } as Record<Verdict, string>,
    items: {
      proved: { c: "An Anthropic mathematician used Claude to prove the Riemann Hypothesis on 20 Nov.", r: "Levent Alpöge released a Claude-assisted formal proof in Lean that day; it is certified by Lean FRO and Mathlib. No human referee, journal or Clay Institute ruling yet." },
      lines: { c: "The proof runs 17 million lines of code.", r: "17.4 million lines in the first version. A rewrite with the same theorems in about 113,000 lines appeared on 25 Nov, twelve days before the column." },
      oneDay: { c: "Machines verified it in a day.", r: "People certified it the next day using fast independent checkers. The slowest checks took up to 122 hours; all finished by 27 Nov." },
      years167: { c: "Unsolved for 167 years.", r: "Riemann posed it in 1859. 2026 − 1859 = 167." },
      encryption: { c: "This past week's “encryption confusion” shows we are post-comprehensible.", r: "A false RSA rumour, then asymptotic lattice results. Experts explained them within days: no deployed scheme broken." },
      thousand: { c: "Fewer than a thousand people build truly frontier AI.", r: "An estimate. No count exists; published guesses run from a few hundred to a few thousand." },
      billion: { c: "Some researchers get offers of up to a billion dollars.", r: "From 2025 press reports of Meta offers (one reported at up to $1.5B over six years); Meta disputed details." },
      wangQuote1: { c: "Wang: “an alien mind that we don't understand.”", r: "Matches his 22 Nov essay on X as quoted by Fortune. He is Meta's Chief AI Officer." },
      wangQuote2: { c: "Wang: “Nearly every field could be accelerated at a pace beyond what humans can understand or monitor.”", r: "We could not find this sentence verbatim; it appears only as a paraphrase elsewhere." },
      hermeneutics: { c: "Jack Clark calls for “Machine Hermeneutics”.", r: "He did, on X and in Import AI 482 (23 Nov) — partly in the newsletter's fiction section, a story set in 2033." },
      transistors: { c: "AI arranges billions of transistors in chips.", r: "Tools like Google's AlphaChip place large blocks (macros), not individual transistors, and AlphaChip's results remain disputed in the literature." },
      nvidia: { c: "Nvidia is too big to fail, even after Jensen Huang's fall and resurrection.", r: "Huang resigned on 12 Nov and was reinstated on 23 Nov. “Too big to fail” is the author's judgement, not an official designation." },
      protein: { c: "AI predicts almost any protein's shape and designs new ones.", r: "AlphaFold and computational protein design won the 2024 Nobel Prize in Chemistry. Accuracy is lower for disordered regions and complexes." },
      fusion: { c: "AI is steering fusion reactors.", r: "DeepMind steered plasma in a research tokamak (TCV, Lausanne; Nature, 2022). Not a power-producing reactor." },
    } as Record<string, { c: string; r: string }>,
    tally: (n: string, of: string) => `${n} of ${of} claims`,
  },
  reading: {
    kicker: "06 · Our reading",
    title: "Post-comprehensible, or pre-explained?",
    lead: "This part is ours, not Axios's.",
    items: [
      { t: "Checking scales; understanding doesn't", b: "The RH proof was trusted not because someone understood it but because the checking was open, independent and logged. For any field where AI outruns people, the thing to build is the checking, not more trust in insiders." },
      { t: "“Insiders” isn't quite right", b: "The certifiers were open-source volunteers and academics, not AI-lab staff. The column's fear, dependence on a small circle of insiders, is real only where checking is closed." },
      { t: "Explanation is a market", b: "Jack Clark's “Machine Hermeneutics” is a job description: people who turn machine results into human understanding. Every field AI touches will need them, and so will every founder selling an AI result to a buyer who has to trust it." },
      { t: "Watch the speed of correction", b: "The encryption scare lasted about four days. The lesson for founders is that a claim you cannot check yourself is worth exactly as much as the slowest credible checker who has looked at it." },
    ],
  },
  notes: {
    kicker: "Before you quote it",
    title: "Cautions and sources",
    items: [
      { t: "Conflict of interest", b: "Researched and drawn with Claude (Anthropic). Anthropic's model and staff are the report's subject. Verdicts rely only on outside sources." },
      { t: "Formally certified, not refereed", b: "The proof is certified by the Lean FRO and Mathlib Initiative and checked by many independent kernels. No human referee has signed it off, no journal has published it, and the Clay Institute has not ruled; its rules require publication and two years." },
      { t: "What was proved", b: "The Riemann Hypothesis and the Generalized Riemann Hypothesis for Dirichlet L-functions only, as stated in Mathlib. It relies on Mathlib's definitions meaning what they are meant to." },
      { t: "Moving story", b: "Figures are as of 7 Dec 2026. Line counts and checks are from Sutherland's pages, last updated 27 Nov. We will update this page if referees, journals or standards bodies rule." },
      { t: "An opinion column", b: "Axios's piece is opinion. Where we say “the author's view”, the claim is a judgement or estimate, not a checkable fact." },
    ],
    sourcesTitle: "Sources",
    credit: "Quotations are short and attributed. Charts are drawn from the numbers on the named pages.",
  },
  colophon: {
    shareTitle: "Checked, Not Understood",
    disclaimer: "A reading of an opinion column against the primary record, made with Claude (Anthropic) — a disclosed conflict of interest.",
    cta: "Talk through what AI means for your field",
  },
}

type Copy = typeof en

const fa: Copy = {
  hero: {
    kicker: "گزارش‌ها",
    lead:
      "Axios می‌گوید وارد عصر «هوش مصنوعیِ فراتر از فهم» شده‌ایم: ماشین‌ها حالا کشف‌هایی می‌کنند که تقریباً کسی نمی‌تواند دنبالشان کند. مثال اصلی‌اش واقعی است. ۲۰ نوامبر اثباتی از فرضیه‌ی ریمان با کمک Claude منتشر شد و جامعه‌ی Lean یک روز بعد درستی‌اش را تأیید کرد. اما سوابق چیزی دقیق‌تر از «هیچ‌کس نمی‌فهمدش» نشان می‌دهد: اثبات خیلی پیش از آنکه کسی بفهمدش، وارسی شد. همین فاصله، وارسی‌شده ولی فهمیده‌نشده، اصل ماجراست.",
    byline: "خوانش و نمودار: فرجاد · منابع: Axios، Lean FRO، MIT (اندرو ساترلند)، Trail of Bits، CISA",
    status: "یادداشت نظر، سنجیده با منابع دست‌اول",
    coi: {
      title: "اول، یک تضاد منافع",
      body:
        "این گزارش با Claude تحقیق، فکت‌چک و رسم شده؛ Claude ساخت Anthropic است، همان شرکتی که مدل و ریاضی‌دانش در مرکز این ماجرا هستند. هر داوری پایین به منابعی بیرون از Anthropic تکیه دارد و پیوندشان آمده. با این آگاهی بخوانید.",
    },
    kpis: [
      { n: "۱۷٫۴M", l: "خط کد Lean در اثبات اول", d: "۱۷۵٬۱۸۷ فایل، منتشرشده در ۲۰ نوامبر ۲۰۲۶." },
      { n: "۱۱۳K", l: "خط در بازنویسیِ فشرده، پنج روز بعد", d: "همان پنج قضیه، ۱۵۴ برابر کوتاه‌تر." },
      { n: "۱۲۲ ساعت", l: "طول کشید کندترین وارسیِ سرتاسری", d: "تأیید بعد از یک روز؛ همه‌ی وارسی‌ها تا ۲۷ نوامبر تمام شد." },
      { n: "۰", l: "داور انسانی تا امروز", d: "هنوز نه مجله‌ای، نه حکمی از مؤسسه‌ی Clay." },
    ],
    medals: "چهار نمودار پایین تعاملی‌اند. هر کدام را امتحان کنید یک نشان، در گوشه‌ی پایین، می‌گیرید.",
  },
  shrink: {
    kicker: "۰۱ · اندازه",
    title: "هفده میلیون خط، بعد صدهزار خط",
    lead: "Axios اثبات را «۱۷ میلیون خط کدِ گیج‌کننده» می‌نامد. این فقط پنج روز درست بود. وقتی یادداشت منتشر شد، دوازده روز از انتشار بازنویسی‌ای می‌گذشت که همان قضیه‌ها را در حدود ۱۱۳ هزار خط ثابت می‌کند.",
    pick: "نسخه",
    versions: {
      original: { t: "نسخه‌ی اصلی", d: "لوانت آلپوگه، ۲۰ نوامبر" },
      readable: { t: "بازنویسیِ خوانا", d: "لوک سرنو و همکاران، ۲۵ نوامبر" },
      compact: { t: "بازنویسیِ فشرده", d: "همان گروه، ۲۵ نوامبر" },
    } as Record<ProofVersion, { t: string; d: string }>,
    lines: "خط کد Lean",
    files: "فایل",
    times: (x: string) => `${x} برابر کوتاه‌تر از نسخه‌ی اصلی`,
    pages: (p: string) => `حدود ${p} صفحه‌ی چاپی، هر صفحه ۵۰ خط`,
    caption:
      "خط‌های فایل‌های ‎.lean، با خط‌های خالی؛ نسخه‌ی اصلی هیچ توضیحی (comment) ندارد. هر سه نسخه همان پنج قضیه را ثابت می‌کنند: فرضیه‌ی ریمان به بیانِ Mathlib، و فرضیه‌ی تعمیم‌یافته‌ی ریمان برای تابع‌های L دیریکله. منبع: صفحه‌های وارسیِ اندرو ساترلند، MIT (به‌روزشده ۲۷ نوامبر ۲۰۲۶). میله‌ها روی مقیاس لگاریتمی.",
    body: [
      "اثباتی به این طول را کسی نمی‌خواند؛ ماشین وارسی‌اش می‌کند. بازنویسی‌های کوتاه مهم‌اند چون اولین قدم از «وارسی‌شده» به «فهمیده‌شده»اند: یک آدم دست‌کم می‌تواند صدهزار خط را قدم‌به‌قدم مرور کند.",
      "دامنه‌ی اثبات هم از تیتر باریک‌تر است. آنچه ثابت شده فرضیه‌ی ریمان و تعمیمش به تابع‌های L دیریکله است. خانواده‌های دیگرِ تابع‌های L، که فرضیه‌ی تعمیم‌یافته‌ی کامل آن‌ها را هم دربر می‌گیرد، جزو این اثبات نبودند.",
    ],
  },
  clock: {
    kicker: "۰۲ · وارسی",
    title: "«ماشین‌ها در یک روز وارسی‌اش کردند»؛ چه کسی، و با چه سرعتی؟",
    lead: "Axios می‌گوید: «ماشین‌ها در یک روز وارسی‌اش کردند.» Lean FRO و Mathlib Initiative واقعاً روز بعد تأییدش کردند. پشت این تأیید چند وارسی‌کننده‌ی مستقل است که بعضی‌شان خیلی بیشتر از یک روز طول کشیدند.",
    scale: "مقیاس",
    linear: "ساعت",
    log: "لگاریتمی",
    hours: (h: string) => `${h} ساعت`,
    minutes: (m: string) => `${m} دقیقه`,
    threads: (n: string) => `${n} رشته`,
    single: "یک رشته",
    independentTag: "هسته‌ی مستقل",
    certified: "یک روز: حدود زمانی که Lean FRO و Mathlib تأییدش کردند (۲۱ نوامبر، ۱۳:۵۵ به وقت جهانی)",
    caption:
      "زمان واقعیِ هر وارسی روی خروجیِ ۶۱٫۶ گیگابایتیِ اثبات اصلی (۱٬۴۶۸٬۴۱۸ تعریف و قضیه)، طبق گزارش اندرو ساترلند (MIT؛ وارسی‌ها با Claude Code اجرا شدند). هسته‌های مستقل جدا از هسته‌ی خودِ Lean نوشته شده‌اند؛ con-leche همراه با اثباتی صوری می‌آید که نمی‌تواند اثبات غلط را بپذیرد.",
    body: [
      "وارسی‌کننده‌ها هم‌نظرند. هسته‌ی خود Lean، نسخه‌ی «بدگمانِ» آن، و هسته‌هایی که آدم‌های دیگر به زبان‌های دیگر نوشته‌اند همه اثبات را می‌پذیرند؛ و دو ابزار جدا تأیید می‌کنند که قضیه‌ی ثابت‌شده دقیقاً همان بیانِ Mathlib از فرضیه است، نه چیزی شبیه آن. این بیان را نظریه‌اعدادی‌ها خیلی پیش از وجودِ اثبات نوشته و بررسی کرده بودند.",
      "پس جمله‌ی صادقانه این نیست که «ماشین‌ها در یک روز وارسی‌اش کردند». این است: آدم‌ها با وارسی‌کننده‌های مستقل و سریع، یک روزه تأییدش کردند و کندترین وارسی‌ها پنج روز بعد تمام شد. احتیاطی که می‌ماند این است که همه‌ی این‌ها به این تکیه دارد که تعریف‌های Mathlib همان معنایی را بدهند که ریاضی‌دان‌ها منظور دارند.",
    ],
  },
  history: {
    kicker: "۰۳ · تازه نیست، فقط بزرگ‌تر است",
    title: "ریاضیات پیش‌تر هم به ماشین اعتماد کرده",
    lead: "«هیچ انسانی کامل نمی‌فهمد چطور کار می‌کند» در اندازه تازه است، نه در نوع. روی یک اثبات بزنید.",
    understood: "فهم انسانی در زمان خودش",
    items: {
      fourColour: "کامپیوتر حالت‌هایی را وارسی کرد که هیچ آدمی دستی وارسی نمی‌کرد. ریاضی‌دان‌ها سال‌ها بحث کردند که آیا این اثبات حساب می‌شود.",
      kepler: "داورها گفتند «۹۹٪ مطمئن‌اند» و بیشتر از این نمی‌توانند. یک اثبات صوری شانزده سال بعد کار را تمام کرد.",
      pythagorean: "گواهیِ ۲۰۰ ترابایتی: درست، وارسی‌پذیر، و بی‌آنکه چیزی درباره‌ی «چرا» بگوید.",
      riemann: "یک مسئله‌ی باز مرکزی، با ایده‌هایی که ماشین پیدا کرد، وارسی‌شده در چند روز. فهم انسانی تازه شروع شده.",
    } as Record<string, string>,
    caption: "منابع: Appel و Haken (۱۹۷۶)؛ Hales و همکاران، Forum of Mathematics, Pi (۲۰۱۷)؛ Heule، Kullmann و Marek، SAT 2016 (arXiv:1605.00723)؛ Lean FRO و Mathlib Initiative (۲۰۲۶).",
    body: [
      "تازگیِ ۲۰۲۶ این نیست که ماشین اثباتی را وارسی کرد که کسی نمی‌تواند در ذهن نگهش دارد. این است که مسئله معروف‌ترین پرسشِ بازِ ریاضیات بود، ایده‌های کلیدی از ماشین آمد، و همه‌اش در ملأعام اتفاق افتاد، با وارسی‌هایی که ساعت‌به‌ساعت ثبت شدند.",
    ],
  },
  crypto: {
    kicker: "۰۴ · «سردرگمیِ رمزنگاری»",
    title: "ترسی که یادداشت به آن اشاره می‌کند ولی توضیحش نمی‌دهد",
    lead: "Axios «سردرگمیِ رمزنگاری در هفته‌ی گذشته» را نشانه‌ی این می‌داند که از فهم عبور کرده‌ایم. این ترتیبِ اتفاق‌هاست.",
    steps: [
      { d: "۲۸ و ۲۹ نوامبر", t: "شایعه‌ای در X می‌گوید یک آزمایشگاه هوش مصنوعی RSA-2048 را شکسته؛ رمزنگاری‌ای که پشت بخش بزرگی از وب است. پخش می‌شود." },
      { d: "۳۰ نوامبر", t: "Anthropic الگوریتم‌هایی کوانتومی برای مشبکه‌های ساخت‌یافته (ماژولی) منتشر می‌کند؛ همان ریاضیاتی که زیر استانداردهای جدیدِ پساکوانتومی است." },
      { d: "۱ دسامبر", t: "Trail of Bits: نتیجه‌ها مجانبی‌اند. به درجه‌هایی از مشبکه نیاز دارند که خیلی بزرگ‌تر از ۲۵۶، ۵۱۲ یا ۱۰۲۴ِ مورد استفاده است. توصیه به هر کس که ML-KEM، ML-DSA یا FN-DSA به کار می‌برد: «فعلاً هیچ کاری نکنید.»" },
      { d: "۲ دسامبر", t: "دفتر سایبری کاخ سفید، NSA و CISA: پیشرفت‌های اخیر «تهدیدی فوری و گسترده نیستند»، اما صنعت باید «با شتاب ارتقا دهد»." },
    ],
    verdictTitle: "آیا RSA شکسته شد؟",
    verdict: "نه. هیچ منبع رسمی یا متخصصی چنین نمی‌گوید. کار جدید، در نظریه، طرح‌های مبتنی بر مشبکه را هدف گرفته، آن هم در اندازه‌هایی که کسی به کار نمی‌برد.",
    caption: "منابع: Trail of Bits (۱ دسامبر ۲۰۲۶)؛ بیانیه‌ی مشترک ONCD، NSA و CISA (۲ دسامبر ۲۰۲۶). منشأ شایعه از گزارش‌های رسانه‌ای است.",
    body: [
      "سردرگمی واقعی بود، اما علتش ریاضیاتی نبود که کسی نفهمد. علتش شایعه‌ای بود که از متخصص‌هایی که می‌توانستند وارسی‌اش کنند سریع‌تر حرکت کرد. آن‌ها وارسی کردند، ظرف چند روز. الگوی کل این ماجرا همین است: گلوگاه فهم نیست؛ این است که صدای کسانی که می‌توانند وارسی کنند با چه سرعتی شنیده می‌شود.",
    ],
  },
  claims: {
    kicker: "۰۵ · یادداشت، ادعا به ادعا",
    title: "چهارده ادعا، وارسی‌شده",
    lead: "بر اساس حکم فیلتر کنید. هر کارت ادعای یادداشت و آنچه سوابق نشان می‌دهد را می‌گوید.",
    all: "همه",
    verdicts: { verified: "تأییدشده", context: "درست، با زمینه", wrong: "نادرست", opinion: "نظر نویسنده", unverified: "وارسی‌نشدنی" } as Record<Verdict, string>,
    items: {
      proved: { c: "یک ریاضی‌دانِ Anthropic در ۲۰ نوامبر با Claude فرضیه‌ی ریمان را ثابت کرد.", r: "لوانت آلپوگه همان روز اثباتی صوری در Lean با کمک Claude منتشر کرد؛ Lean FRO و Mathlib تأییدش کرده‌اند. هنوز نه داور انسانی، نه مجله، نه حکم مؤسسه‌ی Clay." },
      lines: { c: "اثبات ۱۷ میلیون خط کد است.", r: "نسخه‌ی اول ۱۷٫۴ میلیون خط. بازنویسی‌ای با همان قضیه‌ها در حدود ۱۱۳ هزار خط ۲۵ نوامبر منتشر شد، دوازده روز پیش از یادداشت." },
      oneDay: { c: "ماشین‌ها در یک روز وارسی‌اش کردند.", r: "آدم‌ها روز بعد، با وارسی‌کننده‌های مستقل و سریع، تأییدش کردند. کندترین وارسی‌ها تا ۱۲۲ ساعت طول کشید و همه تا ۲۷ نوامبر تمام شد." },
      years167: { c: "۱۶۷ سال حل‌نشده ماند.", r: "ریمان آن را ۱۸۵۹ مطرح کرد. ۲۰۲۶ منهای ۱۸۵۹ می‌شود ۱۶۷." },
      encryption: { c: "«سردرگمیِ رمزنگاریِ» هفته‌ی گذشته نشان می‌دهد از فهم عبور کرده‌ایم.", r: "اول یک شایعه‌ی غلط درباره‌ی RSA، بعد نتیجه‌هایی مجانبی درباره‌ی مشبکه‌ها. متخصص‌ها ظرف چند روز توضیحشان دادند: هیچ طرحِ در حال استفاده‌ای نشکست." },
      thousand: { c: "کمتر از هزار نفر هوش مصنوعیِ واقعاً پیشرو می‌سازند.", r: "یک تخمین. هیچ شمارشی وجود ندارد؛ حدس‌های منتشرشده از چند صد تا چند هزار نفرند." },
      billion: { c: "بعضی پژوهشگرها پیشنهادهای تا یک میلیارد دلاری می‌گیرند.", r: "از گزارش‌های رسانه‌ای ۲۰۲۵ درباره‌ی پیشنهادهای Meta (یکی تا ۱٫۵ میلیارد دلار در شش سال گزارش شد)؛ Meta جزئیات را رد کرد." },
      wangQuote1: { c: "وانگ: «ذهنی بیگانه که آن را نمی‌فهمیم.»", r: "با جستار ۲۲ نوامبرش در X، به نقل Fortune، می‌خواند. او مدیر ارشد هوش مصنوعیِ Meta است." },
      wangQuote2: { c: "وانگ: «تقریباً هر رشته‌ای می‌تواند با سرعتی فراتر از فهم یا نظارتِ انسان شتاب بگیرد.»", r: "این جمله را عیناً پیدا نکردیم؛ فقط جای دیگری به‌صورت نقل به مضمون آمده." },
      hermeneutics: { c: "جک کلارک از «تأویل‌شناسیِ ماشین» حرف می‌زند.", r: "زده؛ در X و در Import AI 482 (۲۳ نوامبر)، بخشی‌اش در بخش داستانیِ خبرنامه که در سال ۲۰۳۳ می‌گذرد." },
      transistors: { c: "هوش مصنوعی میلیاردها ترانزیستور را در تراشه‌ها می‌چیند.", r: "ابزارهایی مثل AlphaChipِ گوگل بلوک‌های بزرگ (ماکروها) را جانمایی می‌کنند، نه ترانزیستورهای تکی، و نتیجه‌های AlphaChip هنوز در ادبیات علمی محل مناقشه است." },
      nvidia: { c: "انویدیا بزرگ‌تر از آن است که شکست بخورد، حتی بعد از سقوط و بازگشتِ جنسن هوانگ.", r: "هوانگ ۱۲ نوامبر استعفا داد و ۲۳ نوامبر برگشت. «بزرگ‌تر از آنکه شکست بخورد» داوریِ نویسنده است، نه عنوانی رسمی." },
      protein: { c: "هوش مصنوعی شکل تقریباً هر پروتئینی را پیش‌بینی می‌کند و پروتئین تازه طراحی می‌کند.", r: "AlphaFold و طراحی محاسباتیِ پروتئین جایزه‌ی نوبل شیمی ۲۰۲۴ را بردند. دقت برای نواحیِ بی‌نظم و مجموعه‌ها کمتر است." },
      fusion: { c: "هوش مصنوعی رآکتورهای همجوشی را هدایت می‌کند.", r: "DeepMind پلاسما را در یک توکامکِ پژوهشی (TCV، لوزان؛ Nature، ۲۰۲۲) هدایت کرد. رآکتورِ تولیدِ انرژی نبود." },
    } as Record<string, { c: string; r: string }>,
    tally: (n: string, of: string) => `${n} ادعا از ${of}`,
  },
  reading: {
    kicker: "۰۶ · برداشت ما",
    title: "فراتر از فهم، یا هنوز توضیح‌داده‌نشده؟",
    lead: "این بخش برداشت ماست، نه حرف Axios.",
    items: [
      { t: "وارسی مقیاس‌پذیر است؛ فهم نه", b: "به اثبات ریمان اعتماد شد نه چون کسی فهمیدش، بلکه چون وارسی باز، مستقل و ثبت‌شده بود. در هر رشته‌ای که هوش مصنوعی از آدم‌ها جلو می‌زند، چیزی که باید ساخت سازوکار وارسی است، نه اعتماد بیشتر به خودی‌ها." },
      { t: "«خودی‌ها» دقیق نیست", b: "تأییدکننده‌ها داوطلبان متن‌باز و دانشگاهی بودند، نه کارمندان آزمایشگاه‌های هوش مصنوعی. نگرانیِ یادداشت، یعنی وابستگی به حلقه‌ای کوچک از خودی‌ها، فقط جایی واقعی است که وارسی بسته باشد." },
      { t: "توضیح‌دادن یک بازار است", b: "«تأویل‌شناسیِ ماشین» جک کلارک شرح یک شغل است: کسانی که نتیجه‌ی ماشین را به فهم انسانی تبدیل می‌کنند. هر رشته‌ای که هوش مصنوعی به آن دست بزند به آن‌ها نیاز دارد، و هر بنیان‌گذاری که نتیجه‌ای از هوش مصنوعی را به خریداری می‌فروشد که باید به آن اعتماد کند." },
      { t: "سرعتِ اصلاح را بپایید", b: "ترسِ رمزنگاری حدود چهار روز طول کشید. درس برای بنیان‌گذارها: ادعایی که خودتان نمی‌توانید وارسی کنید، دقیقاً به اندازه‌ی کندترین وارسی‌کننده‌ی معتبری می‌ارزد که به آن نگاه کرده." },
    ],
  },
  notes: {
    kicker: "پیش از استناد",
    title: "احتیاط‌ها و منابع",
    items: [
      { t: "تضاد منافع", b: "با Claude (ساختِ Anthropic) تحقیق و رسم شده. مدل و کارمندان Anthropic موضوع این گزارش‌اند. داوری‌ها فقط به منابع بیرونی تکیه دارند." },
      { t: "تأیید صوری، نه داوری", b: "اثبات را Lean FRO و Mathlib Initiative تأیید کرده‌اند و هسته‌های مستقل بسیاری وارسی‌اش کرده‌اند. هنوز هیچ داور انسانی امضایش نکرده، هیچ مجله‌ای منتشرش نکرده و مؤسسه‌ی Clay حکمی نداده؛ قاعده‌اش انتشار و دو سال صبر است." },
      { t: "دقیقاً چه ثابت شد", b: "فرضیه‌ی ریمان و فرضیه‌ی تعمیم‌یافته‌ی ریمان فقط برای تابع‌های L دیریکله، به بیانِ Mathlib. به این تکیه دارد که تعریف‌های Mathlib همان معنای مقصود را داشته باشند." },
      { t: "ماجرایی در جریان", b: "عددها تا ۷ دسامبر ۲۰۲۶ است. شمارش خط‌ها و وارسی‌ها از صفحه‌های ساترلند است که آخرین بار ۲۷ نوامبر به‌روز شده. اگر داورها، مجله‌ها یا نهادهای استاندارد حکمی بدهند این صفحه را به‌روز می‌کنیم." },
      { t: "یک یادداشت نظر", b: "نوشته‌ی Axios یادداشت نظر است. جایی که می‌گوییم «نظر نویسنده»، ادعا داوری یا تخمین است، نه واقعیتی وارسی‌پذیر." },
    ],
    sourcesTitle: "منابع",
    credit: "نقل‌قول‌ها کوتاه‌اند و منبع دارند. نمودارها از عددهای صفحه‌های نام‌برده رسم شده‌اند.",
  },
  colophon: {
    shareTitle: "وارسی‌شده، نه فهمیده‌شده",
    disclaimer: "خوانشی از یک یادداشت نظر در برابر منابع دست‌اول، ساخته‌شده با Claude (ساخت Anthropic)؛ تضاد منافعی که آشکار شده.",
    cta: "درباره‌ی معنای هوش مصنوعی برای رشته‌تان حرف بزنیم",
  },
}

export const COPY: Record<Locale, Copy> = { en, fa }

export const SOURCES = [
  { label: "VandeHei, J. (7 Dec 2026). The age of post-comprehensible AI. Axios.", href: "https://www.axios.com/2026/12/07/post-comprehensible-ai-quantum-encryption" },
  { label: "Lean FRO and Mathlib Initiative (21 Nov 2026). Lean verification of the Riemann Hypothesis.", href: "https://leanprover-community.github.io/blog/posts/riemann-hypothesis/" },
  { label: "Sutherland, A. (MIT). Verification files for the Lean proof of the Riemann Hypothesis (updated 27 Nov 2026).", href: "https://math.mit.edu/~drew/grh/" },
  { label: "Sutherland, A. (MIT). Verification files for the shorter Lean proof (updated 27 Nov 2026).", href: "https://math.mit.edu/~drew/shortgrh/" },
  { label: "Sernau, L. et al. grh-lean (shorter proof), GitHub.", href: "https://github.com/lsernau/grh-lean" },
  { label: "Ryan, K. (1 Dec 2026). Answering your questions about Anthropic's lattice cryptography results. Trail of Bits.", href: "https://blog.trailofbits.com/2026/12/01/answering-your-questions-about-anthropics-lattice-cryptography-results/" },
  { label: "ONCD, NSA and CISA (2 Dec 2026). Joint statement on recent advances in cryptographic and cybersecurity capabilities.", href: "https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities" },
  { label: "Clark, J. (23 Nov 2026). Import AI 482.", href: "https://jack-clark.net/2026/11/23/import-ai-482-huawei-kernel-benchmarks-airborne-drone-detection-and-a-national-labs-ai-science-benchmark/" },
  { label: "Heule, M., Kullmann, O. & Marek, V. (2016). Solving and verifying the Boolean Pythagorean triples problem via cube-and-conquer. arXiv:1605.00723.", href: "https://arxiv.org/abs/1605.00723" },
  { label: "Hales, T. et al. (2017). A formal proof of the Kepler conjecture. Forum of Mathematics, Pi. arXiv:1501.02155.", href: "https://arxiv.org/abs/1501.02155" },
  { label: "Degrave, J. et al. (2022). Magnetic control of tokamak plasmas through deep reinforcement learning. Nature 602.", href: "https://doi.org/10.1038/s41586-021-04301-9" },
]
