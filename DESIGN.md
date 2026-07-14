# 칠교 교구 제작실 Design System

## 1. Atmosphere & Identity

- **Design read:** 유치원 교사가 칠교 교구를 직접 설계하고 제작 품질을 점검하는 실습형 시뮬레이션.
- **Atmosphere:** 밝은 작업실, 정돈된 공작대, 손으로 만지는 색종이의 촉감.
- **Signature material:** 얇은 종이 결이 보이는 칠교 조각과 점선 재단 가이드.
- **Color story:** 인터페이스는 먹색과 흰색 중심이며, 칠교 조각에서만 선명한 다색을 사용한다. Figma의 흑백 도구 UI와 콘텐츠 색상 분리 원칙을 참고한다.
- **Memorable moment:** 제작 진행에 따라 한 장의 정사각형이 일곱 조각으로 차례로 분리되고 결과 점수가 즉시 갱신된다.
- **Design dials:** variance 5, motion 4, density 5.

## 2. Color

### Palette

- `--ink-950: #171717` 본문과 주 제어
- `--paper-0: #ffffff` 카드와 작업면
- `--canvas-50: #f4f5f1` 페이지 배경
- `--line-200: #d8d9d2` 경계선
- `--muted-600: #64665f` 보조 문장
- `--accent-yellow: #f6c945`
- `--accent-coral: #f06f5f`
- `--accent-blue: #4c8bf5`
- `--accent-green: #56b881`
- `--accent-violet: #8b6ed9`
- `--accent-orange: #ef9a48`
- `--accent-pink: #df6fa7`
- `--success-700: #177245`
- `--warning-700: #9a5b00`

### Rules

- 색상은 칠교 조각, 진행 상태, 결과 의미에만 사용한다.
- 텍스트와 조작부는 기본적으로 흑백을 유지한다.
- 상태는 색상과 함께 아이콘이 아닌 텍스트·형태 변화로도 전달한다.

## 3. Typography

### Scale

- Display: `clamp(2rem, 4vw, 4rem)`, 700, line-height 1.05
- Section: `clamp(1.25rem, 2vw, 1.75rem)`, 700
- Body: 1rem, 450, line-height 1.65
- Label: 0.78rem, 700, letter-spacing 0.08em
- Metric: `clamp(1.5rem, 3vw, 2.25rem)`, 700

### Font Stack

- Korean/UI: `Arial`, `Noto Sans KR`, `Apple SD Gothic Neo`, sans-serif
- Technical labels: `Consolas`, `SFMono-Regular`, monospace

### Rules

- 긴 한국어 문장은 `word-break: keep-all`을 기본으로 한다.
- 제목은 짧게 유지하고 본문 한 줄 길이는 65자를 넘기지 않는다.

## 4. Spacing & Layout

### Base Unit

- 4px 기반: 4, 8, 12, 16, 24, 32, 48, 64.

### Grid

- 최대 너비 1480px.
- 데스크톱: 제어 320px / 시뮬레이션 유동 / 결과 300px.
- 1100px 이하: 시뮬레이션 위, 제어와 결과 아래 2열.
- 760px 이하: 모든 영역 1열, 가로 스크롤 없음.

### Rules

- 카드 반경 16px, 입력 반경 10px, 버튼은 pill.
- 주요 조작 높이는 최소 44px.

## 5. Components

### Workshop Header

- 활동 목표와 3단계 사용법을 한 화면 상단에서 제공한다.

### Control Panel

- 기본·hover·active·focus-visible·disabled 상태를 갖는다.
- 범위 입력은 현재값과 단위를 항상 함께 표시한다.

### Preset Chips

- 기본은 흰색, 선택 상태는 검은색 배경과 흰색 글자, 점선 focus 표시.

### Tangram Board

- 종이 질감 작업면 위 SVG 조각 7개를 렌더링한다.
- 진행 전에는 정사각형, 제작 중에는 절단 순서 강조, 완료 후에는 미세한 간격으로 분리한다.
- 축소 화면에서도 최소 260px 너비를 확보하되 컨테이너를 넘지 않는다.

### Transport Controls

- 시작/계속, 일시정지, 초기화의 세 상태를 명확한 한글 동사로 표시한다.

### Result Card

- 안전성, 내구성, 맞춤 정확도를 숫자와 쉬운 문장으로 제공한다.
- 진행 막대는 `aria-valuenow`와 텍스트 값을 함께 가진다.

### Learning Note

- 권장 상태와 오개념 방지 문구를 짧게 제공한다.

## 6. Motion & Interaction

### Timing

- 버튼: 140ms, 카드/조각: 240ms, 자동 제작 단계: 650ms.

### Rules

- 애니메이션은 절단 순서와 상태 변화만 설명한다.
- `prefers-reduced-motion`에서는 전환을 제거한다.
- 키보드 focus는 2px 검은 점선과 3px 흰 여백으로 표시한다.

## 7. Depth & Surface

### Strategy

- 배경은 미세한 점 패턴과 부드러운 광원 그라데이션으로 작업실 깊이를 만든다.
- 카드는 1px 회색 테두리와 녹색 기운의 낮은 그림자를 사용한다.
- 작업판은 이중 테두리와 종이 결 패턴으로 물성을 표현한다.
- 장식용 유리 효과나 과한 흐림은 사용하지 않는다.

