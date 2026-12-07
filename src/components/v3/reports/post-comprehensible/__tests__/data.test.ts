// Report 14: the numbers agree with each other and with what the copy says.
import { describe, expect, it } from "vitest"
import { CHECKS, CLAIMS, HISTORY, POSED, PROOF_SIZE, PROVED, VERDICTS, verdictCount } from "../data"
import { COPY } from "../copy"

describe("report 14 data", () => {
  it("the rewrite is about 154 times shorter, about 113K lines", () => {
    expect(Math.round(PROOF_SIZE.original.lines / PROOF_SIZE.compact.lines)).toBe(154)
    expect(Math.round(PROOF_SIZE.compact.lines / 1000)).toBe(113)
    expect((PROOF_SIZE.original.lines / 1e6).toFixed(1)).toBe("17.4")
  })
  it("167 years", () => expect(PROVED - POSED).toBe(167))
  it("slowest check is about 122 hours and finished by 27 Nov", () => {
    const slow = Math.max(...CHECKS.map((c) => c.minutes))
    expect(Math.floor(slow / 60)).toBe(122)
    for (const c of CHECKS) expect(c.done <= "2026-11-27T23:59:59Z").toBe(true)
  })
  it("fourteen claims, every one with copy in both languages", () => {
    expect(CLAIMS).toHaveLength(14)
    expect(VERDICTS.reduce((s, v) => s + verdictCount(v), 0)).toBe(14)
    for (const c of CLAIMS) {
      expect(COPY.en.claims.items[c.key]).toBeDefined()
      expect(COPY.fa.claims.items[c.key]).toBeDefined()
    }
  })
  it("history copy covers every proof", () => {
    for (const h of HISTORY) {
      expect(COPY.en.history.items[h.key]).toBeDefined()
      expect(COPY.fa.history.items[h.key]).toBeDefined()
    }
  })
})
