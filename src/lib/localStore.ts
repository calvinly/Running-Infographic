const KEY = 'running-infographic.state.v1'

export type StoredAppState = {
  speed: number
  loop: boolean
  styleId?: string
}

export function loadAppState(): StoredAppState | null {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) {
      return null
    }
    const parsed = JSON.parse(raw) as StoredAppState
    return parsed
  } catch {
    return null
  }
}

export function saveAppState(state: StoredAppState) {
  localStorage.setItem(KEY, JSON.stringify(state))
}
