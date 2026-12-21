// ============================================================================
// File Path: scripts/import-virgool-article.ts
// Why: Puts Farjad's own article, first published on Virgool, into the Post
//      table as a Persian post. The body is src/content/articles/*.html.
//
//      npx tsx scripts/import-virgool-article.ts            → saves a DRAFT
//      npx tsx scripts/import-virgool-article.ts --publish  → publishes it
//
//      Writes through Prisma, not updatePost(), so it does not trigger the
//      automatic posting to social networks that the admin's Publish does.
//      Deploy the /fa/blog routes BEFORE running it against production: the
//      older code lists every published post on /blog and serves drafts there.
// Env / Identity: Local script (DATABASE_URL)
// ============================================================================

import "./_env"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { calculateReadingTime } from "../src/lib/blog"
import { prisma } from "../src/lib/prisma"

const SLUG = "a-different-kind-of-experience"
const VIRGOOL_URL =
    "https://virgool.ir/@farjadp/%D8%A7%D9%86%D8%AA%D9%82%D8%A7%D9%84-%DB%8C%DA%A9-%D8%AA%D8%AC%D8%B1%D8%A8%D9%87-%D8%A7%D8%B2-%D8%AC%D9%86%D8%B3-%D9%85%D8%AA%D9%81%D8%A7%D9%88%D8%AA-sasr212k9zyw"
// Virgool's own article:published_time.
const PUBLISHED_AT = new Date("2023-08-24T07:50:31+04:30")

async function main() {
    const publish = process.argv.includes("--publish")
    const body = readFileSync(join(process.cwd(), `src/content/articles/${SLUG}.html`), "utf8")
    const note = `<p>این یادداشت اولین بار در ۲ شهریور ۱۴۰۲ (۲۴ اوت ۲۰۲۳) در <a href="${VIRGOOL_URL}" target="_blank" rel="noopener">ویرگول</a> منتشر شد.</p>\n<hr>\n`
    // Farjad's own summary from Virgool.
    const summary = "۴ درس مهمی که توی سه هفته‌ی پر از اتفاقات رو یاد گرفتم قراره با شما به اشتراک بگذارم."

    const data = {
        title: "انتقال یک تجربه از جنس متفاوت",
        content: note + body,
        excerpt: summary,
        seoDescription: summary,
        locale: "fa",
        publishedAt: PUBLISHED_AT,
        readingTime: calculateReadingTime(body),
    }
    const post = await prisma.post.upsert({
        where: { slug: SLUG },
        create: { ...data, slug: SLUG, status: publish ? "PUBLISHED" : "DRAFT" },
        // Without --publish an existing row keeps its status.
        update: { ...data, ...(publish ? { status: "PUBLISHED" as const } : {}) },
    })
    console.log(`${post.status}  /fa/blog/${post.slug}`)
}

main()
    .catch((error) => {
        console.error(error)
        process.exitCode = 1
    })
    .finally(() => prisma.$disconnect())
