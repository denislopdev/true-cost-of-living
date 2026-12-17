import type { AppSettings, LifestyleState, SavedScenario } from '../types'
import { applyPreset } from '../data/presets'

const KEYS = {
  lifestyle: 'tcol.lifestyle',
  scenarios: 'tcol.scenarios',
  settings: 'tcol.settings',
  whatIf: 'tcol.whatIf',
} as const

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

function write(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Quota or private mode — fail silently.
  }
}

export function loadLifestyle(): LifestyleState {
  return read(KEYS.lifestyle, applyPreset('single'))
}

export function saveLifestyle(state: LifestyleState): void {
  write(KEYS.lifestyle, state)
}

export function loadScenarios(): SavedScenario[] {
  return read(KEYS.scenarios, [])
}

export function saveScenarios(scenarios: SavedScenario[]): void {
  write(KEYS.scenarios, scenarios)
}

export function loadSettings(): AppSettings {
  return read(KEYS.settings, {
    theme: 'dark',
    manualFxRates: {},
    useManualFx: false,
  } satisfies AppSettings)
}

export function saveSettings(settings: AppSettings): void {
  write(KEYS.settings, settings)
}

export function loadWhatIf(): LifestyleState | null {
  return read(KEYS.whatIf, null)
}

export function saveWhatIf(state: LifestyleState | null): void {
  if (state == null) {
    localStorage.removeItem(KEYS.whatIf)
    return
  }
  write(KEYS.whatIf, state)
}

export function uid(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`
}
