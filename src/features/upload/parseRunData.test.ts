import { describe, expect, it } from 'vitest'
import { parseRunData } from './parseRunData'

describe('parseRunData', () => {
  it('parses valid CSV rows', () => {
    const csv = [
      'date,distance,durationMinutes,location,effort,raceTags,shoes',
      '2010-10-10,26.2,240,Chicago,race,marathon|major,Nike',
    ].join('\n')

    const result = parseRunData(csv, 'csv')
    expect(result.errors).toHaveLength(0)
    expect(result.parsedRuns[0]?.distance).toBe(26.2)
    expect(result.parsedRuns[0]?.raceTags).toEqual(['marathon', 'major'])
  })

  it('returns errors for invalid row shape', () => {
    const csv = [
      'date,distance,durationMinutes,location,effort,raceTags',
      '2010-10-10,0,240,Chicago,race,marathon',
    ].join('\n')

    const result = parseRunData(csv, 'csv')
    expect(result.parsedRuns).toHaveLength(0)
    expect(result.errors[0]).toContain('Row 1')
  })
})
