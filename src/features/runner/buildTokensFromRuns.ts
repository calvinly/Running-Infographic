import type { RunInput, RunningStats } from '../../types/runData'
import type { PartId } from './skeleton'
import type { RunnerToken } from './tokens'

const PALETTE = ['#dc2626', '#1d4ed8', '#ea580c', '#15803d', '#475569', '#0f766e']

const ZONE_TEMPLATES: { part: PartId; rows: number; cols: number; baseSize: number }[] = [
  { part: 'head', rows: 4, cols: 3, baseSize: 9 },
  { part: 'torso', rows: 7, cols: 4, baseSize: 11 },
  { part: 'leftThigh', rows: 5, cols: 3, baseSize: 10 },
  { part: 'leftShin', rows: 5, cols: 3, baseSize: 9 },
  { part: 'rightThigh', rows: 5, cols: 3, baseSize: 10 },
  { part: 'rightShin', rows: 5, cols: 3, baseSize: 9 },
  { part: 'leftUpperArm', rows: 4, cols: 2, baseSize: 9 },
  { part: 'leftForearm', rows: 4, cols: 2, baseSize: 9 },
  { part: 'rightUpperArm', rows: 4, cols: 2, baseSize: 9 },
  { part: 'rightForearm', rows: 4, cols: 2, baseSize: 9 },
  { part: 'leftFoot', rows: 1, cols: 2, baseSize: 8 },
  { part: 'rightFoot', rows: 1, cols: 2, baseSize: 8 },
  { part: 'leftHeel', rows: 1, cols: 1, baseSize: 8 },
  { part: 'rightHeel', rows: 1, cols: 1, baseSize: 8 },
  { part: 'leftHand', rows: 1, cols: 1, baseSize: 8 },
  { part: 'rightHand', rows: 1, cols: 1, baseSize: 8 },
  { part: 'hair', rows: 1, cols: 2, baseSize: 7 },
  { part: 'leftFingers', rows: 1, cols: 1, baseSize: 7 },
  { part: 'rightFingers', rows: 1, cols: 1, baseSize: 7 },
]

function pickColor(seed: number) {
  return PALETTE[seed % PALETTE.length]
}

/**
 * Build a runner from uploaded run logs and computed stats.
 *
 * Big stats anchor the head + torso (calling-card numbers like total miles and the
 * longest run). Each individual run contributes a few words (distance, location,
 * effort tag) that fan out across the limbs so as the runner cycles, the actual
 * data of each run rides along the body that produced it.
 */
export function buildTokensFromRuns(runs: RunInput[], stats: RunningStats | null): RunnerToken[] {
  const tokens: RunnerToken[] = []
  let counter = 0
  const next = () => `gen-${++counter}`

  if (stats) {
    tokens.push({
      id: next(),
      text: `${stats.totalMiles}`,
      part: 'torso',
      along: 0.28,
      perp: 0,
      fontSize: 22,
      color: '#dc2626',
      weight: 900,
    })
    tokens.push({
      id: next(),
      text: 'TOTAL MILES',
      part: 'torso',
      along: 0.4,
      perp: 0,
      fontSize: 10,
      color: '#475569',
      weight: 700,
    })
    tokens.push({
      id: next(),
      text: `${stats.totalHours}h`,
      part: 'torso',
      along: 0.55,
      perp: -0.55,
      fontSize: 12,
      color: '#1d4ed8',
      weight: 800,
    })
    tokens.push({
      id: next(),
      text: `${stats.runsLogged} RUNS`,
      part: 'torso',
      along: 0.55,
      perp: 0.55,
      fontSize: 10,
      color: '#475569',
      weight: 700,
    })
    tokens.push({
      id: next(),
      text: `${stats.uniqueShoes} SHOES`,
      part: 'torso',
      along: 0.7,
      perp: -0.55,
      fontSize: 10,
      color: '#475569',
      weight: 700,
    })
    tokens.push({
      id: next(),
      text: `${stats.totalCalories} CAL`,
      part: 'torso',
      along: 0.7,
      perp: 0.55,
      fontSize: 10,
      color: '#475569',
      weight: 700,
    })
    tokens.push({
      id: next(),
      text: `LONGEST ${stats.longestRun}MI`,
      part: 'head',
      along: 0.6,
      perp: 0,
      fontSize: 9,
      color: '#475569',
      weight: 800,
    })
    if (stats.races > 0) {
      tokens.push({
        id: next(),
        text: `${stats.races} RACES`,
        part: 'head',
        along: 0.3,
        perp: -0.3,
        fontSize: 9,
        color: '#dc2626',
        weight: 800,
      })
    }
  }

  // Distribute each individual run across the limbs in a stable, even pattern.
  let tokenSeed = 0
  for (let runIndex = 0; runIndex < runs.length; runIndex += 1) {
    const run = runs[runIndex]
    const phrases = [
      `${run.distance.toFixed(1)}MI`,
      run.location.toUpperCase(),
      run.effort.toUpperCase(),
      ...run.raceTags.map((tag) => tag.toUpperCase()),
    ]

    for (const phrase of phrases) {
      const zone = ZONE_TEMPLATES[tokenSeed % ZONE_TEMPLATES.length]
      const slotIndex = Math.floor(tokenSeed / ZONE_TEMPLATES.length)
      const cells = zone.rows * zone.cols
      const slot = slotIndex % cells
      const row = Math.floor(slot / zone.cols)
      const col = slot % zone.cols

      const along = (row + 0.5) / zone.rows
      const perp = ((col + 0.5) / zone.cols) * 2 - 1

      // Deterministic jitter so adjacent tokens don't overlap on the strict grid.
      const jA = (((tokenSeed * 1_234_567) % 97) / 97 - 0.5) * 0.07
      const jP = (((tokenSeed * 7_654_321) % 89) / 89 - 0.5) * 0.12
      const finalAlong = Math.max(0.06, Math.min(0.94, along + jA))
      const finalPerp = Math.max(-0.82, Math.min(0.82, perp * 0.7 + jP))

      tokens.push({
        id: next(),
        text: phrase,
        part: zone.part,
        along: finalAlong,
        perp: finalPerp,
        fontSize: zone.baseSize + (tokenSeed % 3) - 1,
        color: pickColor(tokenSeed + runIndex),
        weight: run.effort === 'race' ? 800 : 600,
      })

      tokenSeed += 1
      if (tokens.length > 360) {
        return tokens
      }
    }
  }

  return tokens
}
