import type { RunInput, RunningStats } from '../../types/runData'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const CALORIES_PER_MILE = 98

export function computeStats(runs: RunInput[]): RunningStats {
  const monthly = new Array(12).fill(0)
  const shoes = new Set<string>()

  let totalMiles = 0
  let totalMinutes = 0
  let longestRun = 0
  let races = 0

  for (const run of runs) {
    const date = new Date(run.date)
    if (!Number.isNaN(date.getTime())) {
      monthly[date.getMonth()] += run.distance
    }
    totalMiles += run.distance
    totalMinutes += run.durationMinutes
    longestRun = Math.max(longestRun, run.distance)
    if (run.effort === 'race') {
      races += 1
    }
    if (run.shoes) {
      shoes.add(run.shoes)
    }
  }

  return {
    totalMiles: Number(totalMiles.toFixed(1)),
    totalHours: Number((totalMinutes / 60).toFixed(1)),
    totalCalories: Math.round(totalMiles * CALORIES_PER_MILE),
    uniqueShoes: shoes.size,
    runsLogged: runs.length,
    longestRun: Number(longestRun.toFixed(1)),
    races,
    monthlyMileage: MONTHS.map((month, index) => ({ month, miles: Number(monthly[index].toFixed(1)) })),
  }
}
