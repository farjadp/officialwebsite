import { describe, expect, it } from "vitest"
import { shapePersianWord } from "@/lib/persian-shaping"

/** Undo the visual order, then let NFKC map the joined forms back to letters. */
const back = (s: string | null) => [...(s ?? "")].reverse().join("").normalize("NFKC")

describe("shapePersianWord", () => {
    it("keeps the letters of every word it shapes", () => {
        for (const w of ["انتقال", "یک", "تجربه", "از", "جنس", "متفاوت", "پژوهشگر", "چگونه", "سلام"]) {
            expect(back(shapePersianWord(w))).toBe(w)
        }
    })

    it("picks the joined forms", () => {
        // ی initial, ک final — in visual order
        expect(shapePersianWord("یک")).toBe("\ufb8f\ufbfe")
        // ا does not join the letter after it
        expect(shapePersianWord("از")).toBe("\ufeaf\ufe8d")
    })

    it("leaves anything else to the caller", () => {
        expect(shapePersianWord("AI")).toBeNull()
        expect(shapePersianWord("۲۴")).toBeNull()
        expect(shapePersianWord("چرا؟")).toBeNull()
    })
})
