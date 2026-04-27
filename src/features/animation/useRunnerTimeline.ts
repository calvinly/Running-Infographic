import { useEffect, useRef, useState } from 'react'

type UseRunnerTimelineArgs = {
  speed: number
  isPlaying: boolean
  loop: boolean
  /** Per-style multiplier so different running styles cadence differently at speed=1. */
  cadenceMultiplier?: number
}

const STRIDE_HZ_AT_SPEED_ONE = 1.2 // 1.2 stride cycles per second at speed = 1

/**
 * Drive a continuously increasing phase (in radians) from requestAnimationFrame.
 * Consumers can modulo by 2π for cyclic motion (legs/arms) or by larger spans
 * for slower-moving traversal (the runner crossing the stage).
 */
export function useRunnerTimeline({
  speed,
  isPlaying,
  loop,
  cadenceMultiplier = 1,
}: UseRunnerTimelineArgs) {
  const [phase, setPhase] = useState(0)
  const frameRef = useRef<number | null>(null)
  const lastTimeRef = useRef<number | null>(null)

  useEffect(() => {
    if (!isPlaying) {
      lastTimeRef.current = null
      return
    }

    const tick = (now: number) => {
      const last = lastTimeRef.current ?? now
      const dt = (now - last) / 1000
      lastTimeRef.current = now

      setPhase((previous) => {
        const advance =
          dt * speed * cadenceMultiplier * STRIDE_HZ_AT_SPEED_ONE * Math.PI * 2
        const nextValue = previous + advance
        if (!loop) {
          return Math.min(nextValue, Math.PI * 200)
        }
        return nextValue % (Math.PI * 200)
      })

      frameRef.current = requestAnimationFrame(tick)
    }

    frameRef.current = requestAnimationFrame(tick)

    return () => {
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current)
      }
      frameRef.current = null
      lastTimeRef.current = null
    }
  }, [isPlaying, loop, speed, cadenceMultiplier])

  return phase
}
