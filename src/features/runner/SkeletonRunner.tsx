import { useMemo } from 'react'
import { computePose, placeOnPart, type RunningStyle } from './skeleton'
import type { RunnerToken } from './tokens'

type SkeletonRunnerProps = {
  tokens: RunnerToken[]
  phase: number
  style: RunningStyle
  width?: number
  height?: number
  groundY?: number
  /** When true, renders faint bones underneath the tokens for debugging. */
  showBones?: boolean
}

export function SkeletonRunner({
  tokens,
  phase,
  style,
  width = 1100,
  height = 1000,
  groundY,
  showBones = false,
}: SkeletonRunnerProps) {
  const baseY = groundY ?? height - 400
  const runnerX = width / 2

  const cyclePhase = ((phase % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2)

  const pose = useMemo(
    () => computePose(cyclePhase, runnerX, baseY, style),
    [cyclePhase, runnerX, baseY, style],
  )

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label="Animated word-art runner"
      className="skeleton-runner"
    >
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="100%" stopColor="#eef2ff" />
        </linearGradient>
      </defs>

      <rect width={width} height={height} fill="url(#sky)" />

      {showBones &&
        Object.values(pose).map((part, idx) => {
          if (part.length === 0) {
            return null
          }
          const tipX = part.originX + Math.cos(part.rotation) * part.length
          const tipY = part.originY + Math.sin(part.rotation) * part.length
          return (
            <line
              key={`bone-${idx}`}
              x1={part.originX}
              y1={part.originY}
              x2={tipX}
              y2={tipY}
              stroke="rgba(56, 189, 248, 0.55)"
              strokeWidth={3}
            />
          )
        })}

      {tokens.map((tokenItem) => {
        const part = pose[tokenItem.part]
        const placed = placeOnPart(
          part,
          tokenItem.along,
          tokenItem.perp,
          tokenItem.rotateOffset ?? 0,
        )
        const rotationDeg = (placed.rotation * 180) / Math.PI + 90
        return (
          <text
            key={tokenItem.id}
            x={placed.x}
            y={placed.y}
            fill={tokenItem.color}
            fontWeight={tokenItem.weight ?? 600}
            fontSize={tokenItem.fontSize}
            textAnchor="middle"
            dominantBaseline="middle"
            transform={`rotate(${rotationDeg}, ${placed.x}, ${placed.y})`}
            style={{ fontFamily: 'Inter, system-ui, sans-serif', letterSpacing: 0.4 }}
          >
            {tokenItem.text}
          </text>
        )
      })}
    </svg>
  )
}
