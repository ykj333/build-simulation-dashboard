"use client"

import { useEffect, useState } from "react"
import { ControlsPanel } from "./ControlsPanel"
import { ResultPanel } from "./ResultPanel"
import { TangramBoard } from "./TangramBoard"
import { calculateScores, presets, progressMessage } from "@/lib/simulation"
import type { Material, PresetKey, SimulationConfig } from "@/lib/simulation"

const initialConfig: SimulationConfig = presets.recommended.config

type WorkshopState = {
  readonly config: SimulationConfig
  readonly progress: number
  readonly running: boolean
  readonly activePreset: PresetKey | null
}

const initialState: WorkshopState = {
  config: initialConfig,
  progress: 0,
  running: false,
  activePreset: "recommended",
}

export function TangramWorkshop() {
  const [workshop, setWorkshop] = useState<WorkshopState>(initialState)
  const scores = calculateScores(workshop.config)

  useEffect(() => {
    if (!workshop.running || workshop.progress >= 7) return
    const timer = window.setTimeout(() => {
      setWorkshop((current) => {
        const progress = Math.min(7, current.progress + 1)
        return { ...current, progress, running: progress < 7 }
      })
    }, 650)
    return () => window.clearTimeout(timer)
  }, [workshop.progress, workshop.running])

  function selectPreset(preset: PresetKey) {
    setWorkshop({ config: presets[preset].config, activePreset: preset, progress: 0, running: false })
  }

  function updateMaterial(material: Material) {
    setWorkshop((current) => ({
      ...current,
      config: { ...current.config, material },
      activePreset: null,
    }))
  }

  function updateNumber(field: "size" | "precision" | "cornerRadius", value: number) {
    setWorkshop((current) => ({
      ...current,
      config: { ...current.config, [field]: value },
      activePreset: null,
    }))
  }

  function cutPiece(pieceIndex: number) {
    if (pieceIndex !== workshop.progress || workshop.progress >= 7) return
    setWorkshop((current) => ({ ...current, running: false, progress: current.progress + 1 }))
  }

  function reset() {
    setWorkshop(initialState)
  }

  return (
    <div className="workshop-shell">
      <ControlsPanel
        config={workshop.config}
        activePreset={workshop.activePreset}
        onPreset={selectPreset}
        onMaterial={updateMaterial}
        onSize={(value) => updateNumber("size", value)}
        onPrecision={(value) => updateNumber("precision", value)}
        onCornerRadius={(value) => updateNumber("cornerRadius", value)}
        onLaminate={(laminate) => {
          setWorkshop((current) => ({
            ...current,
            config: { ...current.config, laminate },
            activePreset: null,
          }))
        }}
      />

      <section className="panel simulation-panel" aria-labelledby="simulation-title">
        <div className="panel__heading panel__heading--row">
          <div>
            <span className="step-label">STEP 02</span>
            <h2 id="simulation-title">재단 과정 관찰하기</h2>
          </div>
          <span className="phase-badge">{workshop.progress === 0 ? "설계 준비" : workshop.progress < 7 ? "재단 중" : "제작 완료"}</span>
        </div>
        <TangramBoard
          progress={workshop.progress}
          precision={workshop.config.precision}
          cornerRadius={workshop.config.cornerRadius}
          size={workshop.config.size}
          material={workshop.config.material}
          laminate={workshop.config.laminate}
          onPieceCut={cutPiece}
        />
        <p className="status-text" aria-live="polite">{progressMessage(workshop.progress)}</p>
        <div className="transport" aria-label="제작 제어">
          <button
            className="button button--primary"
            type="button"
            disabled={workshop.progress === 7}
            onClick={() => setWorkshop((current) => ({ ...current, running: true }))}
          >
            {workshop.progress === 0 ? "제작 시작" : workshop.running ? "제작 중…" : "계속 만들기"}
          </button>
          <button
            className="button"
            type="button"
            disabled={!workshop.running}
            onClick={() => setWorkshop((current) => ({ ...current, running: false }))}
          >
            일시정지
          </button>
          <button className="button button--quiet" type="button" onClick={reset}>처음부터</button>
        </div>
      </section>

      <ResultPanel scores={scores} progress={workshop.progress} laminate={workshop.config.laminate} />
    </div>
  )
}
