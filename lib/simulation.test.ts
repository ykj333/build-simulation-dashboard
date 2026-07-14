import { describe, expect, it } from "vitest"
import { calculateScores, presets, progressMessage } from "./simulation"

describe("calculateScores", () => {
  it("권장 프리셋은 안전성과 내구성이 모두 75점 이상이다", () => {
    const scores = calculateScores(presets.recommended.config)
    expect(scores.safety).toBeGreaterThanOrEqual(75)
    expect(scores.durability).toBeGreaterThanOrEqual(75)
  })

  it("높은 정밀도는 맞춤 정확도를 높인다", () => {
    const low = calculateScores({ ...presets.economy.config, precision: 1 })
    const high = calculateScores({ ...presets.economy.config, precision: 5 })
    expect(high.accuracy).toBeGreaterThan(low.accuracy)
  })
})

describe("progressMessage", () => {
  it("완료 상태를 쉬운 문장으로 알린다", () => {
    expect(progressMessage(7)).toContain("일곱 조각")
  })
})
