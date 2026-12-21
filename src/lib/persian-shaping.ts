// ============================================================================
// File Path: src/lib/persian-shaping.ts
// Why: Satori (next/og) measures a Persian word by its unjoined letters but
//      draws the joined ones, so at headline size the words sit at uneven
//      distances. This replaces each letter with its joined form (Arabic
//      Presentation Forms) and puts them in left-to-right visual order, so
//      what Satori measures is what it draws. For drawing only: never put the
//      result in HTML, where it could not be searched or read aloud.
// ============================================================================

/** First code point of a letter's forms, and how many it has (4 joins both sides, 2 only the right). */
const FORMS: Record<string, [start: number, count: 1 | 2 | 4]> = {
    "ء": [0xfe80, 1], "آ": [0xfe81, 2], "أ": [0xfe83, 2], "ؤ": [0xfe85, 2], "إ": [0xfe87, 2], "ئ": [0xfe89, 4],
    "ا": [0xfe8d, 2], "ب": [0xfe8f, 4], "ة": [0xfe93, 2], "ت": [0xfe95, 4], "ث": [0xfe99, 4], "ج": [0xfe9d, 4],
    "ح": [0xfea1, 4], "خ": [0xfea5, 4], "د": [0xfea9, 2], "ذ": [0xfeab, 2], "ر": [0xfead, 2], "ز": [0xfeaf, 2],
    "س": [0xfeb1, 4], "ش": [0xfeb5, 4], "ص": [0xfeb9, 4], "ض": [0xfebd, 4], "ط": [0xfec1, 4], "ظ": [0xfec5, 4],
    "ع": [0xfec9, 4], "غ": [0xfecd, 4], "ف": [0xfed1, 4], "ق": [0xfed5, 4], "ل": [0xfedd, 4], "م": [0xfee1, 4],
    "ن": [0xfee5, 4], "ه": [0xfee9, 4], "و": [0xfeed, 2],
    "پ": [0xfb56, 4], "چ": [0xfb7a, 4], "ژ": [0xfb8a, 2], "ک": [0xfb8e, 4], "گ": [0xfb92, 4], "ی": [0xfbfc, 4],
}
const LAM_ALEF: Record<string, number> = { "آ": 0xfef5, "أ": 0xfef7, "إ": 0xfef9, "ا": 0xfefb }

/**
 * One Persian word as joined glyphs in visual order, or null when it holds
 * anything this table does not cover (digits, Latin, diacritics) — the caller
 * then draws the word as it is.
 */
export function shapePersianWord(word: string): string | null {
    const letters = [...word]
    if (!letters.some((l) => FORMS[l]) || letters.some((l) => !FORMS[l] && l !== "\u200c")) return null

    const joinsNext = (l: string | undefined) => l !== undefined && FORMS[l]?.[1] === 4
    const joinsPrevious = (l: string | undefined) => l !== undefined && (FORMS[l]?.[1] ?? 0) >= 2
    const out: string[] = []

    for (let i = 0; i < letters.length; i++) {
        const letter = letters[i]
        if (letter === "\u200c") {
            out.push("\u200a")
            continue
        }
        const [start] = FORMS[letter]
        const before = joinsPrevious(letter) && joinsNext(letters[i - 1])
        const next = letters[i + 1]
        if (letter === "ل" && next !== undefined && LAM_ALEF[next]) {
            out.push(String.fromCharCode(LAM_ALEF[next] + (before ? 1 : 0)))
            i++
            continue
        }
        const after = joinsNext(letter) && joinsPrevious(next)
        // Unicode orders every letter's forms: isolated, final, initial, medial.
        out.push(String.fromCharCode(start + (before && after ? 3 : after ? 2 : before ? 1 : 0)))
    }
    return out.reverse().join("")
}
