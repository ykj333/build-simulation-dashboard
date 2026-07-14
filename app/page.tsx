import { TangramWorkshop } from "@/components/TangramWorkshop"

export default function HomePage() {
  return (
    <main>
      <header className="hero">
        <div className="hero__eyebrow">KINDERGARTEN MAKER LAB · 활동 02</div>
        <div className="hero__grid">
          <div>
            <h1>한 장의 정사각형을<br />일곱 가지 생각으로</h1>
            <p className="hero__lead">
              재료와 재단 방법을 조절하며 안전하고 오래 쓰는 칠교 교구를 설계해 보세요.
            </p>
          </div>
          <ol className="hero__steps" aria-label="사용 방법">
            <li><span>1</span>재료와 크기를 고릅니다.</li>
            <li><span>2</span>제작을 시작하거나 조각을 직접 누릅니다.</li>
            <li><span>3</span>안전성·내구성·맞춤 정확도를 비교합니다.</li>
          </ol>
        </div>
      </header>
      <TangramWorkshop />
      <footer className="page-note">
        <strong>학습용 단순화 모델</strong>
        <span>
          점수는 재료 특성과 제작 조건의 관계를 이해하기 위한 상대값입니다. 실제 결과는 재료 두께,
          도구, 작업 숙련도에 따라 달라질 수 있습니다.
        </span>
      </footer>
    </main>
  )
}
