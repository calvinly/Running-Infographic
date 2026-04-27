import { z } from 'zod'
import type { RunInput } from '../../types/runData'

const runSchema = z.object({
  date: z.string().min(1),
  distance: z.number().positive(),
  durationMinutes: z.number().positive(),
  location: z.string().min(1),
  effort: z.enum(['easy', 'steady', 'hard', 'race']),
  raceTags: z.array(z.string()),
  shoes: z.string().optional(),
  notes: z.string().optional(),
})

function normalizeHeaders(header: string) {
  return header.trim().toLowerCase()
}

function parseCsv(text: string): Record<string, string>[] {
  const [headerLine, ...rows] = text.split(/\r?\n/).filter(Boolean)
  if (!headerLine) {
    return []
  }
  const headers = headerLine.split(',').map(normalizeHeaders)
  return rows.map((row) => {
    const cells = row.split(',')
    return headers.reduce<Record<string, string>>((acc, header, index) => {
      acc[header] = (cells[index] ?? '').trim()
      return acc
    }, {})
  })
}

function castRow(row: Record<string, string>): RunInput {
  return {
    date: row.date,
    distance: Number(row.distance),
    durationMinutes: Number(row.durationminutes ?? row.duration_minutes),
    location: row.location,
    effort: (row.effort as RunInput['effort']) ?? 'steady',
    raceTags: (row.racetags ?? '').split('|').filter(Boolean),
    shoes: row.shoes || undefined,
    notes: row.notes || undefined,
  }
}

export function parseRunData(inputText: string, fileType: 'csv' | 'json') {
  const raw = fileType === 'json' ? (JSON.parse(inputText) as Record<string, unknown>[]) : parseCsv(inputText)
  const parsedRuns: RunInput[] = []
  const errors: string[] = []

  raw.forEach((row, index) => {
    const candidate = fileType === 'json' ? row : castRow(row as Record<string, string>)
    const result = runSchema.safeParse(candidate)
    if (result.success) {
      parsedRuns.push(result.data)
      return
    }
    errors.push(`Row ${index + 1}: ${result.error.issues.map((issue) => issue.message).join(', ')}`)
  })

  return { parsedRuns, errors }
}
