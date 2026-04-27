import { describe, expect, it } from 'vitest'
import { computeStats } from './computeStats'

describe('computeStats', () => {
  it('computes aggregate values from runs', () => {
    const stats = computeStats([
      {
        date: '2010-01-10',
        distance: 8,
        durationMinutes: 66,
        location: 'Lincoln Park',
        effort: 'steady',
        raceTags: ['tempo'],
        shoes: 'Pegasus',
      },
      {
        date: '2010-10-10',
        distance: 26.2,
        durationMinutes: 240,
        location: 'Chicago',
        effort: 'race',
        raceTags: ['marathon'],
        shoes: 'Adizero',
      },
    ])

    expect(stats.totalMiles).toBe(34.2)
    expect(stats.runsLogged).toBe(2)
    expect(stats.uniqueShoes).toBe(2)
    expect(stats.races).toBe(1)
    expect(stats.monthlyMileage.find((month) => month.month === 'Jan')?.miles).toBe(8)
    expect(stats.monthlyMileage.find((month) => month.month === 'Oct')?.miles).toBe(26.2)
  })
})
