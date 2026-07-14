import type { SimulationScores } from "@/lib/simulation"

type ResultPanelProps = {
  readonly scores: SimulationScores
  readonly progress: number
  readonly laminate: boolean
}

const metrics = [
  { key: "safety", label: "안전성", hint: "둥근 모서리와 부드러운 재료" },
  { key: "durability", label: "내구성", hint: "반복 사용과 보관에 견디는 정도" },
  { key: "accuracy", label: "맞춤 정확도", hint: "일곱 조각이 다시 맞는 정도" },
] as const

export function ResultPanel(props: ResultPanelProps) {
  return (
    <section className="panel result-panel" aria-labelledby="result-title">
      <div className="panel__heading">
        <span className="step-label">STEP 03</span>
        <h2 id="result-title">수업 준비 점검</h2>
      </div>

      <div className="score-seal">
        <span>종합 준비도</span>
        <strong>{props.scores.average}</strong>
        <small>/ 100</small>
      </div>
      <p className="verdict">{props.scores.verdict}</p>

      <div className="metrics">
        {metrics.map((metric) => {
          const value = props.scores[metric.key]
          return (
            <div className="metric" key={metric.key}>
              <div className="metric__label"><strong>{metric.label}</strong><span>{value}점</span></div>
              <div
                className="meter"
                role="progressbar"
                aria-label={metric.label}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={value}
              >
                <span style={{ width: `${value}%` }} />
              </div>
              <small>{metric.hint}</small>
            </div>
          )
        })}
      </div>

      <div className="teacher-note" data-ready={props.progress === 7}>
        <strong>{props.progress === 7 ? "교실 적용 질문" : "제작 전 확인"}</strong>
        <p>
          {props.progress === 7
            ? "조각을 섞고 ‘다시 정사각형을 만들까?’라고 물어보세요."
            : "제작을 시작하면 재단 순서와 조각 분리를 관찰할 수 있어요."}
        </p>
      </div>
      {props.laminate && <p className="caution">코팅 표면은 조명 아래에서 빛날 수 있어요. 유아 눈높이에서 반사를 확인하세요.</p>}
    </section>
  )
}
