import { readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, expect, it } from "vitest"
import { calculateReadingTime, formatPostDateFa, postPath, processContent } from "@/lib/blog"

describe("processContent", () => {
    it("keeps the ids English headings already have", () => {
        const { headings } = processContent("<h2>What's Next, Really?</h2><h2>What's Next, Really?</h2>")
        expect(headings.map((h) => h.id)).toEqual(["whats-next-really", "whats-next-really-1"])
    })

    it("gives every heading of the Persian article its own non-empty id", () => {
        const html = readFileSync(join(process.cwd(), "src/content/articles/a-different-kind-of-experience.html"), "utf8")
        const { headings, processedHtml } = processContent(html)
        expect(headings).toHaveLength(5)
        expect(new Set(headings.map((h) => h.id)).size).toBe(5)
        expect(headings[0].id).toBe("نکته-ی-اول-عدم-ارتباط")
        expect(processedHtml).toContain(`id="${headings[4].id}"`)
        expect(calculateReadingTime(html)).toBe(11)
    })
})

describe("postPath", () => {
    it("puts Persian posts under /fa and everything else under /blog", () => {
        expect(postPath({ slug: "x", locale: "fa" })).toBe("/fa/blog/x")
        expect(postPath({ slug: "x", locale: "en" })).toBe("/blog/x")
    })
})

describe("formatPostDateFa", () => {
    it("prints the Virgool date in Persian", () => {
        expect(formatPostDateFa(new Date("2023-08-24T07:50:31+04:30"))).toBe("۲۴ اوت ۲۰۲۳")
    })
})
