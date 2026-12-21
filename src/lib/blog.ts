// ============================================================================
// File Path: src/lib/blog.ts
// Why: The pure helpers behind the article pages, shared by /blog (English)
//      and /fa/blog (Persian). They used to live inside the English page,
//      where heading ids were built with \w — which matches no Persian letter,
//      so every Persian heading would have got an empty id.
// ============================================================================

import type { Locale } from "@/lib/nav"

export interface Heading {
    id: string
    text: string
    level: number
}

/** `Post.locale` is a free string column; anything that is not "fa" is English. */
export function postLocale(post: { locale: string }): Locale {
    return post.locale === "fa" ? "fa" : "en"
}

/** The public path of an article, under the locale it is written in. */
export function postPath(post: { slug: string; locale: string }): string {
    return postLocale(post) === "fa" ? `/fa/blog/${post.slug}` : `/blog/${post.slug}`
}

/** Real reading time from the content, at 200 words a minute. */
export function calculateReadingTime(html: string): number {
    const text = html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim()
    const words = text.split(" ").filter(Boolean).length
    return Math.max(1, Math.ceil(words / 200))
}

/** Persian dates follow the reports: Gregorian calendar, Persian names and digits. */
export function formatPostDateFa(date: Date): string {
    return date.toLocaleDateString("fa-IR-u-ca-gregory", {
        year: "numeric",
        month: "long",
        day: "numeric",
        timeZone: "UTC",
    })
}

/** Strip what the page header already shows, give headings ids, collect the TOC. */
export function processContent(html: string): { processedHtml: string; headings: Heading[] } {
    // 1. Remove <h1> tags entirely (they shouldn't be in the body, the title is in the header)
    let cleanHtml = html.replace(/<h1[^>]*>[\s\S]*?<\/h1>\s*/gi, "")

    // 2. Remove leading images (possibly wrapped in <p> tags) that appear at the very beginning
    cleanHtml = cleanHtml.replace(/^(?:\s*<p>\s*<img[^>]+>\s*<\/p>\s*)+/i, "")
    cleanHtml = cleanHtml.replace(/^(?:\s*<img[^>]+>\s*)+/i, "")

    const headings: Heading[] = []
    const usedIds = new Set<string>()

    const processedHtml = cleanHtml.replace(
        /<(h[23])([^>]*)>([\s\S]*?)<\/\1>/gi,
        (match, tag, attrs, content) => {
            if (/\bid=/i.test(attrs)) return match
            const level = parseInt(tag[1])
            const plainText = content.replace(/<[^>]+>/g, "").trim()
            if (!plainText) return match

            const baseId = plainText
                .toLowerCase()
                .replace(/\u200c/g, " ")
                .replace(/[^\p{L}\p{N}_\s]/gu, "")
                .trim()
                .replace(/\s+/g, "-")
                .slice(0, 60)

            let id = baseId
            let n = 1
            while (usedIds.has(id)) id = `${baseId}-${n++}`
            usedIds.add(id)
            headings.push({ id, text: plainText, level })
            return `<${tag}${attrs} id="${id}">${content}</${tag}>`
        }
    )

    return { processedHtml, headings }
}
