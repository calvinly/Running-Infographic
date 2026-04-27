import { useRef, type ChangeEvent } from 'react'
import { parseRunData } from './parseRunData'
import type { RunInput } from '../../types/runData'

type UploadPanelProps = {
  onDataLoaded: (runs: RunInput[]) => void
  onErrors: (errors: string[]) => void
}

export function UploadPanel({ onDataLoaded, onErrors }: UploadPanelProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  const onFileSelected = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) {
      return
    }

    const text = await file.text()
    const isJson = file.name.toLowerCase().endsWith('.json')
    const { parsedRuns, errors } = parseRunData(text, isJson ? 'json' : 'csv')

    onDataLoaded(parsedRuns)
    onErrors(errors)
    if (inputRef.current) {
      inputRef.current.value = ''
    }
  }

  return (
    <section className="upload-panel">
      <h3>Upload New Running Data</h3>
      <p>Drop in CSV or JSON with date, distance, durationMinutes, location, effort, raceTags.</p>
      <input ref={inputRef} type="file" accept=".csv,.json" onChange={onFileSelected} />
    </section>
  )
}
