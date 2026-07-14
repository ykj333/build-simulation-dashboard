import { materials, presets } from "@/lib/simulation"
import type { Material, PresetKey, SimulationConfig } from "@/lib/simulation"

const presetKeys = ["economy", "recommended", "durable"] as const satisfies readonly PresetKey[]

type ControlsPanelProps = {
  readonly config: SimulationConfig
  readonly activePreset: PresetKey | null
  readonly onPreset: (preset: PresetKey) => void
  readonly onMaterial: (material: Material) => void
  readonly onSize: (size: number) => void
  readonly onPrecision: (precision: number) => void
  readonly onCornerRadius: (cornerRadius: number) => void
  readonly onLaminate: (laminate: boolean) => void
}

export function ControlsPanel(props: ControlsPanelProps) {
  return (
    <section className="panel controls-panel" aria-labelledby="controls-title">
      <div className="panel__heading">
        <span className="step-label">STEP 01</span>
        <h2 id="controls-title">교구 설계하기</h2>
      </div>

      <div className="preset-list" aria-label="설계 프리셋">
        {presetKeys.map((key) => (
          <button
            className="preset-chip"
            data-active={props.activePreset === key}
            aria-pressed={props.activePreset === key}
            key={key}
            onClick={() => props.onPreset(key)}
            type="button"
          >
            {presets[key].label}
          </button>
        ))}
      </div>

      <label className="field">
        <span>재료</span>
        <select
          value={props.config.material}
          onChange={(event) => {
            const material = materials.find((item) => item === event.target.value)
            if (material) props.onMaterial(material)
          }}
        >
          {materials.map((material) => <option key={material}>{material}</option>)}
        </select>
      </label>

      <RangeField
        label="완성 크기"
        min={18}
        max={36}
        step={2}
        value={props.config.size}
        unit="cm"
        onChange={props.onSize}
      />
      <RangeField
        label="재단 정밀도"
        min={1}
        max={5}
        step={1}
        value={props.config.precision}
        unit="단계"
        onChange={props.onPrecision}
      />
      <RangeField
        label="모서리 둥글기"
        min={0}
        max={6}
        step={1}
        value={props.config.cornerRadius}
        unit="mm"
        onChange={props.onCornerRadius}
      />

      <label className="toggle-field">
        <input
          type="checkbox"
          checked={props.config.laminate}
          onChange={(event) => props.onLaminate(event.target.checked)}
        />
        <span className="toggle" aria-hidden="true" />
        <span><strong>보호 코팅 추가</strong><small>내구성은 높지만 빛 반사를 확인해요.</small></span>
      </label>
    </section>
  )
}

type RangeFieldProps = {
  readonly label: string
  readonly min: number
  readonly max: number
  readonly step: number
  readonly value: number
  readonly unit: string
  readonly onChange: (value: number) => void
}

function RangeField(props: RangeFieldProps) {
  return (
    <label className="field range-field">
      <span>{props.label}<output>{props.value}{props.unit}</output></span>
      <input
        type="range"
        min={props.min}
        max={props.max}
        step={props.step}
        value={props.value}
        onChange={(event) => props.onChange(event.target.valueAsNumber)}
      />
      <span className="range-ends"><small>{props.min}{props.unit}</small><small>{props.max}{props.unit}</small></span>
    </label>
  )
}
