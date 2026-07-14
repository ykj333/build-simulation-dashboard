import type { Material } from "@/lib/simulation"

const pieces = [
  { id: "큰 삼각형 1", points: "0,0 100,0 50,50", color: "yellow", offset: "-3 -3" },
  { id: "큰 삼각형 2", points: "0,0 0,100 50,50", color: "coral", offset: "-3 3" },
  { id: "중간 삼각형", points: "100,0 100,50 50,50", color: "blue", offset: "3 -3" },
  { id: "정사각형", points: "50,50 75,75 50,100 25,75", color: "green", offset: "0 3" },
  { id: "평행사변형", points: "50,50 100,50 100,100 75,75", color: "violet", offset: "3 2" },
  { id: "작은 삼각형 1", points: "0,100 25,75 50,100", color: "orange", offset: "-2 3" },
  { id: "작은 삼각형 2", points: "50,100 75,75 100,100", color: "pink", offset: "2 3" },
] as const

type TangramBoardProps = {
  readonly progress: number
  readonly precision: number
  readonly cornerRadius: number
  readonly size: number
  readonly material: Material
  readonly laminate: boolean
  readonly onPieceCut: (pieceIndex: number) => void
}

export function TangramBoard(props: TangramBoardProps) {
  const spread = (5 - props.precision) * 0.35 + (props.progress === 7 ? 1 : 0)
  const visualSize = 62 + ((props.size - 18) / 18) * 18
  const materialClass = props.material.replaceAll(" ", "-")

  return (
    <div className="board-wrap">
      <div className="board-meta">
        <span>완성 크기 <strong>{props.size} × {props.size}cm</strong></span>
        <span>{props.material}{props.laminate ? " · 보호 코팅" : ""}</span>
      </div>
      <div className={`cutting-mat material-${materialClass}`}>
        <div className="measure measure--top" aria-hidden="true" />
        <div className="measure measure--side" aria-hidden="true" />
        <svg
          className="tangram"
          style={{ width: `${visualSize}%` }}
          viewBox="-8 -8 116 116"
          role="group"
          aria-labelledby="tangram-title tangram-description"
        >
          <title id="tangram-title">칠교 조각 제작판</title>
          <desc id="tangram-description">재단 진행에 따라 정사각형에서 일곱 조각이 분리됩니다.</desc>
          {pieces.map((piece, index) => {
            const isCut = index < props.progress
            const isNext = index === props.progress
            const transform = isCut ? `translate(${piece.offset}) scale(${1 - spread * 0.003})` : undefined
            return (
              <g
                className="piece-group"
                data-cut={isCut}
                data-next={isNext}
                data-rounded={props.cornerRadius > 0}
                key={piece.id}
                role="button"
                tabIndex={isNext ? 0 : -1}
                aria-label={`${piece.id}${isCut ? " 재단 완료" : isNext ? " 다음 재단 조각" : " 재단 대기"}`}
                onClick={() => props.onPieceCut(index)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault()
                    props.onPieceCut(index)
                  }
                }}
              >
                <polygon
                  className={`tangram-piece tangram-piece--${piece.color}`}
                  points={piece.points}
                  transform={transform}
                  vectorEffect="non-scaling-stroke"
                />
              </g>
            )
          })}
        </svg>
        <div className="mat-label">CUTTING MAT · 1:1 GUIDE</div>
      </div>
      <div className="piece-count" aria-live="polite">
        <span>재단 진행</span>
        <strong>{props.progress}<small>/ 7조각</small></strong>
      </div>
    </div>
  )
}
