import { useEffect, useMemo, useRef, useState } from 'react'
import './App.css'
import { useRunnerTimeline } from './features/animation/useRunnerTimeline'
import { PlaybackControls } from './features/controls/PlaybackControls'
import { exportAnimation } from './features/export/exportAnimation'
import { exportStill } from './features/export/exportStill'
import { computeStats } from './features/stats/computeStats'
import { UploadPanel } from './features/upload/UploadPanel'
import { SkeletonRunner } from './features/runner/SkeletonRunner'
import { ORIGINAL_TOKENS } from './features/runner/tokens'
import { buildTokensFromRuns } from './features/runner/buildTokensFromRuns'
import {
  RUNNING_STYLES,
  RUNNING_STYLE_ORDER,
  type RunningStyleId,
} from './features/runner/runningStyles'
import { loadAppState, saveAppState } from './lib/localStore'
import { originalInfographicMeta } from './lib/imageMeta'
import type { RunInput } from './types/runData'

type Source = 'original' | 'uploaded'

function App() {
  const restored = loadAppState()
  const [isPlaying, setIsPlaying] = useState(true)
  const [loop, setLoop] = useState(restored?.loop ?? true)
  const [speed, setSpeed] = useState(restored?.speed ?? 1)
  const [showBones, setShowBones] = useState(false)
  const [runs, setRuns] = useState<RunInput[]>([])
  const [errors, setErrors] = useState<string[]>([])
  const [source, setSource] = useState<Source>('original')
  const [styleId, setStyleId] = useState<RunningStyleId>(
    (restored?.styleId as RunningStyleId | undefined) ?? 'marathon',
  )
  const stylePreset = RUNNING_STYLES[styleId]
  const phase = useRunnerTimeline({
    speed,
    isPlaying,
    loop,
    cadenceMultiplier: stylePreset.cadenceMultiplier,
  })
  const stageRef = useRef<HTMLDivElement>(null)
  const [isFullscreen, setIsFullscreen] = useState(false)

  useEffect(() => {
    saveAppState({ speed, loop, styleId })
  }, [speed, loop, styleId])

  useEffect(() => {
    const onChange = () => setIsFullscreen(!!document.fullscreenElement)
    document.addEventListener('fullscreenchange', onChange)
    return () => document.removeEventListener('fullscreenchange', onChange)
  }, [])

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      void stageRef.current?.requestFullscreen()
    } else {
      void document.exitFullscreen()
    }
  }

  const stats = useMemo(() => (runs.length ? computeStats(runs) : null), [runs])
  const uploadedTokens = useMemo(() => buildTokensFromRuns(runs, stats), [runs, stats])

  const tokens = source === 'uploaded' && runs.length > 0 ? uploadedTokens : ORIGINAL_TOKENS

  const onDataLoaded = (newRuns: RunInput[]) => {
    setRuns(newRuns)
    if (newRuns.length > 0) {
      setSource('uploaded')
    }
  }

  return (
    <main className="app">
      <header>
        <h1>{originalInfographicMeta.title}</h1>
        <p>
          The runner is built from the words and numbers of the original {originalInfographicMeta.year}{' '}
          season. Upload your own run log and the same anatomy is rebuilt from your data.
        </p>
      </header>

      <PlaybackControls
        isPlaying={isPlaying}
        loop={loop}
        speed={speed}
        onPlayPause={() => setIsPlaying((value) => !value)}
        onLoopToggle={() => setLoop((value) => !value)}
        onSpeedChange={setSpeed}
      />

      <section className="source-toggle">
        <button
          type="button"
          className={source === 'original' ? 'active' : ''}
          onClick={() => setSource('original')}
        >
          2010 Original
        </button>
        <button
          type="button"
          className={source === 'uploaded' ? 'active' : ''}
          onClick={() => setSource('uploaded')}
          disabled={runs.length === 0}
        >
          {runs.length > 0 ? `Uploaded (${runs.length} runs)` : 'Uploaded (none yet)'}
        </button>
        <label className="bones-toggle">
          <input
            type="checkbox"
            checked={showBones}
            onChange={(event) => setShowBones(event.target.checked)}
          />
          Show skeleton
        </label>
      </section>

      <section className="style-toggle" aria-label="Running style">
        <span className="style-toggle__label">Running style</span>
        <div className="style-toggle__buttons" role="radiogroup">
          {RUNNING_STYLE_ORDER.map((id) => {
            const preset = RUNNING_STYLES[id]
            return (
              <button
                key={id}
                type="button"
                role="radio"
                aria-checked={styleId === id}
                className={styleId === id ? 'active' : ''}
                onClick={() => setStyleId(id)}
                title={preset.description}
              >
                {preset.label}
              </button>
            )
          })}
        </div>
      </section>

      <div className="runner-stage" ref={stageRef}>
        <SkeletonRunner
          tokens={tokens}
          phase={phase}
          style={stylePreset.style}
          showBones={showBones}
        />
        <button
          type="button"
          className="fullscreen-btn"
          onClick={toggleFullscreen}
          title={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
          aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
        >
          {isFullscreen ? '⤓' : '⤢'}
        </button>
      </div>

      <section className="export-controls">
        <button
          type="button"
          onClick={() => {
            if (stageRef.current) {
              void exportAnimation(stageRef.current)
            }
          }}
        >
          Export WebM
        </button>
        <button
          type="button"
          onClick={() => {
            if (stageRef.current) {
              void exportStill(stageRef.current)
            }
          }}
        >
          Export PNG
        </button>
      </section>

      <UploadPanel
        onDataLoaded={onDataLoaded}
        onErrors={(nextErrors) => setErrors(nextErrors)}
      />

      {errors.length > 0 && (
        <section className="error-panel">
          <h3>Upload Issues</h3>
          <ul>
            {errors.map((error) => (
              <li key={error}>{error}</li>
            ))}
          </ul>
        </section>
      )}

      {stats && (
        <section className="stats-panel">
          <h3>Computed from your upload</h3>
          <div className="stats-grid">
            <p>Total Miles: {stats.totalMiles}</p>
            <p>Total Hours: {stats.totalHours}</p>
            <p>Calories: {stats.totalCalories}</p>
            <p>Runs Logged: {stats.runsLogged}</p>
            <p>Unique Shoes: {stats.uniqueShoes}</p>
            <p>Longest Run: {stats.longestRun} mi</p>
          </div>
        </section>
      )}
    </main>
  )
}

export default App
