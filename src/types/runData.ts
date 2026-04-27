export type RunInput = {
  date: string
  distance: number
  durationMinutes: number
  location: string
  effort: 'easy' | 'steady' | 'hard' | 'race'
  raceTags: string[]
  shoes?: string
  notes?: string
}

export type MonthlyMileage = {
  month: string
  miles: number
}

export type RunningStats = {
  totalMiles: number
  totalHours: number
  totalCalories: number
  uniqueShoes: number
  runsLogged: number
  monthlyMileage: MonthlyMileage[]
  longestRun: number
  races: number
}
