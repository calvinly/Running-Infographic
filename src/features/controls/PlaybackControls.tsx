type PlaybackControlsProps = {
  isPlaying: boolean
  loop: boolean
  speed: number
  onPlayPause: () => void
  onLoopToggle: () => void
  onSpeedChange: (next: number) => void
}

export function PlaybackControls({
  isPlaying,
  loop,
  speed,
  onPlayPause,
  onLoopToggle,
  onSpeedChange,
}: PlaybackControlsProps) {
  return (
    <div className="playback-controls">
      <button type="button" onClick={onPlayPause}>
        {isPlaying ? 'Pause' : 'Play'}
      </button>
      <label>
        Speed
        <input
          type="range"
          min="0.5"
          max="2.5"
          step="0.1"
          value={speed}
          onChange={(event) => onSpeedChange(Number(event.target.value))}
        />
        <span>{speed.toFixed(1)}x</span>
      </label>
      <label>
        <input type="checkbox" checked={loop} onChange={onLoopToggle} />
        Loop
      </label>
    </div>
  )
}
