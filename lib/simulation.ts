export const materials = ["색지", "EVA 폼", "코팅지"] as const
export type Material = (typeof materials)[number]

export type SimulationConfig = {
  readonly material: Material
  readonly size: number
  readonly precision: number
  readonly cornerRadius: number
  readonly laminate: boolean
}

export type SimulationScores = {
  readonly safety: number
  readonly durability: number
  readonly accuracy: number
  readonly average: number
  readonly verdict: string
}

export const presets = {
  economy: {
    label: "빠른 수업용",
    config: { material: "색지", size: 20, precision: 3, cornerRadius: 2, laminate: false },
  },
  recommended: {
    label: "교실 권장",
    config: { material: "EVA 폼", size: 28, precision: 4, cornerRadius: 4, laminate: false },
  },
  durable: {
    label: "오래 쓰는형",
    config: { material: "코팅지", size: 32, precision: 5, cornerRadius: 3, laminate: true },
  },
} as const satisfies Record<string, { readonly label: string; readonly config: SimulationConfig }>

export type PresetKey = keyof typeof presets

const durabilityBase: Record<Material, number> = {
  색지: 46,
  "EVA 폼": 78,
  코팅지: 72,
}

function clampScore(value: number): number {
  return Math.max(0, Math.min(100, Math.round(value)))
}

export function calculateScores(config: SimulationConfig): SimulationScores {
  const materialSafety = config.material === "EVA 폼" ? 10 : 0
  const sizePenalty = config.size > 32 ? (config.size - 32) * 1.5 : 0
  const safety = clampScore(57 + config.cornerRadius * 6 + materialSafety - sizePenalty)
  const laminateBonus = config.laminate ? 17 : 0
  const durability = clampScore(durabilityBase[config.material] + laminateBonus - sizePenalty / 2)
  const materialPenalty = config.material === "EVA 폼" ? 4 : 0
  const accuracy = clampScore(55 + config.precision * 9 - materialPenalty - sizePenalty)
  const average = Math.round((safety + durability + accuracy) / 3)
  const verdict = average >= 85
    ? "수업에서 반복 사용하기 좋은 설계예요."
    : average >= 70
      ? "조금만 다듬으면 교실에서 쓰기 좋아요."
      : "재단 정밀도나 모서리 처리를 더 살펴보세요."

  return { safety, durability, accuracy, average, verdict }
}

export function progressMessage(progress: number): string {
  if (progress === 0) return "정사각형 한 장에 재단 가이드가 준비되었습니다."
  if (progress < 7) return `${progress}개 조각의 재단선을 확인했습니다. 다음 선을 이어 보세요.`
  return "일곱 조각이 완성되었습니다. 조각 사이가 잘 맞는지 결과를 확인하세요."
}
