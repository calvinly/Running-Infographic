import type { RunningStyle } from './skeleton'

export type RunningStyleId = 'marathon' | 'sprint' | 'easyJog' | 'trail' | 'highKnees' | 'walk' | 'crawl'

type StylePreset = {
  id: RunningStyleId
  label: string
  description: string
  /** Multiplier the timeline applies to its base cadence so each style "feels" right. */
  cadenceMultiplier: number
  style: RunningStyle
}

const HALF_PI = Math.PI / 2

export const RUNNING_STYLES: Record<RunningStyleId, StylePreset> = {
  marathon: {
    id: 'marathon',
    label: 'Marathon',
    description: 'Smooth distance pace. Balanced stride and arm swing, minimal vertical bounce.',
    cadenceMultiplier: 1.0,
    style: {
      hipSwing: 0.95,
      hipBias: -0.08,
      kneeBaseBend: 0.35,
      kneeRecoveryBend: 1.95,
      kneeDriveBend: 0.55,
      kneeSecondHarmonic: 0.07,
      ankleRange: 0.9,
      ankleBias: -0.45,
      shoulderSwing: 1.05,
      shoulderBias: -0.18,
      elbowBaseBend: 1.35,
      elbowRecoveryBend: 0.55,
      elbowDriveRelax: 0.15,
      torsoLean: -HALF_PI - 0.2,
      torsoPitchAmp: 0.02,
      bobAmp: 18,
      headTiltAmp: 0.05,
    },
  },
  sprint: {
    id: 'sprint',
    label: 'Sprint',
    description: 'Aggressive top-end speed. Big knee drive, hard arm swing, deep forward lean.',
    cadenceMultiplier: 1.55,
    style: {
      hipSwing: 1.25,
      hipBias: -0.05,
      kneeBaseBend: 0.45,
      kneeRecoveryBend: 2.45,
      kneeDriveBend: 0.4,
      kneeSecondHarmonic: 0.04,
      ankleRange: 1.1,
      ankleBias: -0.35,
      shoulderSwing: 1.45,
      shoulderBias: -0.28,
      elbowBaseBend: 1.55,
      elbowRecoveryBend: 0.4,
      elbowDriveRelax: 0.05,
      torsoLean: -HALF_PI - 0.4,
      torsoPitchAmp: 0.015,
      bobAmp: 28,
      headTiltAmp: 0.08,
    },
  },
  easyJog: {
    id: 'easyJog',
    label: 'Easy Jog',
    description: 'Relaxed conversational pace. Flowing stride, soft knee drive, upright and easy.',
    cadenceMultiplier: 0.82,
    style: {
      hipSwing: 0.78,
      hipBias: -0.07,
      kneeBaseBend: 0.32,
      kneeRecoveryBend: 1.65,
      kneeDriveBend: 0.45,
      kneeSecondHarmonic: 0.14,
      ankleRange: 0.72,
      ankleBias: -0.38,
      shoulderSwing: 0.88,
      shoulderBias: -0.14,
      elbowBaseBend: 1.28,
      elbowRecoveryBend: 0.42,
      elbowDriveRelax: 0.2,
      torsoLean: -HALF_PI - 0.1,
      torsoPitchAmp: 0.035,
      bobAmp: 18,
      headTiltAmp: 0.04,
    },
  },
  trail: {
    id: 'trail',
    label: 'Trail',
    description: 'Off-road grit. Deeper knee bend, careful foot plant, slightly more upright.',
    cadenceMultiplier: 0.92,
    style: {
      hipSwing: 0.95,
      hipBias: -0.1,
      kneeBaseBend: 0.55,
      kneeRecoveryBend: 1.7,
      kneeDriveBend: 0.55,
      kneeSecondHarmonic: 0.09,
      ankleRange: 1.0,
      ankleBias: -0.5,
      shoulderSwing: 1.0,
      shoulderBias: -0.1,
      elbowBaseBend: 1.4,
      elbowRecoveryBend: 0.5,
      elbowDriveRelax: 0.2,
      torsoLean: -HALF_PI - 0.12,
      torsoPitchAmp: 0.025,
      bobAmp: 22,
      headTiltAmp: 0.06,
    },
  },
  highKnees: {
    id: 'highKnees',
    label: 'High Knees',
    description: 'Drill cadence. Knees punch toward chest, arms drive, almost pogo-stick bounce.',
    cadenceMultiplier: 1.2,
    style: {
      hipSwing: 1.4,
      hipBias: 0.05,
      kneeBaseBend: 0.6,
      kneeRecoveryBend: 2.6,
      kneeDriveBend: 0.6,
      kneeSecondHarmonic: 0.05,
      ankleRange: 1.2,
      ankleBias: -0.25,
      shoulderSwing: 1.25,
      shoulderBias: -0.2,
      elbowBaseBend: 1.6,
      elbowRecoveryBend: 0.4,
      elbowDriveRelax: 0.1,
      torsoLean: -HALF_PI - 0.05,
      torsoPitchAmp: 0.02,
      bobAmp: 32,
      headTiltAmp: 0.07,
    },
  },
  walk: {
    id: 'walk',
    label: 'Walk',
    description: 'Natural walking gait. Upright, pendulum leg swing, heel-to-toe, arms in opposition.',
    // Slower cadence so individual steps are clearly visible
    cadenceMultiplier: 0.44,
    style: {
      hipSwing: 0.68,
      hipBias: -0.04,
      // Near-straight swing leg — walkers don't lift the knee high
      kneeBaseBend: 0.15,
      kneeRecoveryBend: 0.58,
      kneeDriveBend: 0.2,
      // High second harmonic produces the characteristic M-curve of walking knee flexion
      // (loading-response bump at heel strike + swing-phase peak)
      kneeSecondHarmonic: 0.28,
      ankleRange: 0.52,
      ankleBias: -0.22,
      // Arms swing more naturally in opposition, elbows relaxed/lower than running
      shoulderSwing: 0.68,
      shoulderBias: -0.06,
      elbowBaseBend: 0.88,
      elbowRecoveryBend: 0.22,
      elbowDriveRelax: 0.3,
      torsoLean: -HALF_PI - 0.03,
      // More fore-aft trunk pitch visible in walking than running
      torsoPitchAmp: 0.05,
      bobAmp: 7,
      headTiltAmp: 0.025,
    },
  },
  crawl: {
    id: 'crawl',
    label: 'Crawl',
    description: 'Mile-26 desperation. Heavy forward pitch, shuffling feet, arms fighting for balance.',
    cadenceMultiplier: 0.3,
    style: {
      hipSwing: 0.48,
      hipBias: 0.1,
      // Knees stay heavily bent the whole time — legs won't fully extend
      kneeBaseBend: 0.78,
      kneeRecoveryBend: 0.65,
      kneeDriveBend: 0.55,
      kneeSecondHarmonic: 0.22,
      // Minimal ankle push-off — foot barely clears the ground
      ankleRange: 0.32,
      ankleBias: -0.08,
      // Wide, desperate arm flail for balance
      shoulderSwing: 1.15,
      shoulderBias: -0.35,
      elbowBaseBend: 1.45,
      elbowRecoveryBend: 0.55,
      elbowDriveRelax: 0.08,
      // Pitched far forward — almost falling — but not so extreme it looks broken
      torsoLean: -HALF_PI - 0.5,
      torsoPitchAmp: 0.07,
      // Low bob — no flight phase, feet barely leave ground
      bobAmp: 8,
      headTiltAmp: 0.1,
    },
  },
}

export const RUNNING_STYLE_ORDER: RunningStyleId[] = [
  'marathon',
  'sprint',
  'easyJog',
  'trail',
  'highKnees',
  'walk',
  'crawl',
]

export function getRunningStyle(id: RunningStyleId): StylePreset {
  return RUNNING_STYLES[id]
}
