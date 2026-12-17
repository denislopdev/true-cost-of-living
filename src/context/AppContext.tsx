import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { applyPreset, emptyLifestyle } from '../data/presets'
import { computeDashboard } from '../lib/calculations'
import { getEffectiveRates } from '../lib/currency'
import {
  loadLifestyle,
  loadScenarios,
  loadSettings,
  loadWhatIf,
  saveLifestyle,
  saveScenarios,
  saveSettings,
  saveWhatIf,
  uid,
} from '../lib/storage'
import type {
  AppSettings,
  ExpenseCategory,
  LifestyleState,
  MovingCosts,
  PersonalConfig,
  PresetId,
  SavedScenario,
  SalaryInputs,
} from '../types'

const defaultMoving: MovingCosts = {
  deposit: 0,
  initialRent: 0,
  transport: 0,
  travel: 0,
  furniture: 0,
  setup: 0,
  emergencyReserve: 0,
  other: 0,
  overlapMonthsAvoided: 0,
}

const defaultSalary: SalaryInputs = {
  savingsGoalMonthly: 0,
  effectiveDeductionPercent: 30,
}

interface AppContextValue {
  lifestyle: LifestyleState
  setConfig: (patch: Partial<PersonalConfig>) => void
  setCategories: (categories: ExpenseCategory[]) => void
  updateCategory: (category: ExpenseCategory) => void
  applyLifestylePreset: (preset: PresetId) => void
  replaceLifestyle: (state: LifestyleState) => void
  dashboard: ReturnType<typeof computeDashboard>
  whatIf: LifestyleState | null
  setWhatIf: (state: LifestyleState | null) => void
  applyWhatIfAsCurrent: () => boolean
  moving: MovingCosts
  setMoving: (patch: Partial<MovingCosts>) => void
  salary: SalaryInputs
  setSalary: (patch: Partial<SalaryInputs>) => void
  scenarios: SavedScenario[]
  saveScenario: (name: string) => void
  renameScenario: (id: string, name: string) => void
  duplicateScenario: (id: string) => void
  deleteScenario: (id: string) => void
  loadScenario: (id: string) => void
  settings: AppSettings
  setSettings: (patch: Partial<AppSettings>) => void
  fxRates: ReturnType<typeof getEffectiveRates>
}

const AppContext = createContext<AppContextValue | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [lifestyle, setLifestyle] = useState<LifestyleState>(() => {
    if (typeof window === 'undefined') return emptyLifestyle()
    return loadLifestyle()
  })
  const [whatIf, setWhatIfState] = useState<LifestyleState | null>(() => {
    if (typeof window === 'undefined') return null
    return loadWhatIf()
  })
  const [moving, setMovingState] = useState<MovingCosts>(defaultMoving)
  const [salary, setSalaryState] = useState<SalaryInputs>(defaultSalary)
  const [scenarios, setScenarios] = useState<SavedScenario[]>(() => {
    if (typeof window === 'undefined') return []
    return loadScenarios()
  })
  const [settings, setSettingsState] = useState<AppSettings>(() => {
    if (typeof window === 'undefined') {
      return { theme: 'dark', manualFxRates: {}, useManualFx: false }
    }
    return loadSettings()
  })

  useEffect(() => {
    saveLifestyle(lifestyle)
  }, [lifestyle])

  useEffect(() => {
    saveWhatIf(whatIf)
  }, [whatIf])

  useEffect(() => {
    saveScenarios(scenarios)
  }, [scenarios])

  useEffect(() => {
    saveSettings(settings)
    document.documentElement.dataset.theme = settings.theme
  }, [settings])

  const setConfig = useCallback((patch: Partial<PersonalConfig>) => {
    setLifestyle((prev) => ({
      ...prev,
      config: { ...prev.config, ...patch, preset: patch.preset ?? 'custom' },
    }))
  }, [])

  const setCategories = useCallback((categories: ExpenseCategory[]) => {
    setLifestyle((prev) => ({
      ...prev,
      categories,
      config: { ...prev.config, preset: 'custom' },
    }))
  }, [])

  const updateCategory = useCallback((category: ExpenseCategory) => {
    setLifestyle((prev) => ({
      ...prev,
      config: { ...prev.config, preset: 'custom' },
      categories: prev.categories.map((c) =>
        c.id === category.id ? category : c,
      ),
    }))
  }, [])

  const applyLifestylePreset = useCallback((preset: PresetId) => {
    setLifestyle(applyPreset(preset))
  }, [])

  const replaceLifestyle = useCallback((state: LifestyleState) => {
    setLifestyle(state)
  }, [])

  const setWhatIf = useCallback((state: LifestyleState | null) => {
    setWhatIfState(state)
  }, [])

  const applyWhatIfAsCurrent = useCallback(() => {
    if (!whatIf) return false
    const ok = window.confirm(
      'Replace your current lifestyle with the what-if scenario? This cannot be undone unless you have a saved scenario.',
    )
    if (!ok) return false
    setLifestyle(whatIf)
    setWhatIfState(null)
    return true
  }, [whatIf])

  const setMoving = useCallback((patch: Partial<MovingCosts>) => {
    setMovingState((prev) => ({ ...prev, ...patch }))
  }, [])

  const setSalary = useCallback((patch: Partial<SalaryInputs>) => {
    setSalaryState((prev) => ({ ...prev, ...patch }))
  }, [])

  const saveScenario = useCallback(
    (name: string) => {
      const now = new Date().toISOString()
      const scenario: SavedScenario = {
        id: uid(),
        name: name.trim() || 'Untitled scenario',
        createdAt: now,
        updatedAt: now,
        lifestyle: structuredClone(lifestyle),
        moving: structuredClone(moving),
        salary: structuredClone(salary),
      }
      setScenarios((prev) => [scenario, ...prev])
    },
    [lifestyle, moving, salary],
  )

  const renameScenario = useCallback((id: string, name: string) => {
    setScenarios((prev) =>
      prev.map((s) =>
        s.id === id
          ? { ...s, name: name.trim() || s.name, updatedAt: new Date().toISOString() }
          : s,
      ),
    )
  }, [])

  const duplicateScenario = useCallback((id: string) => {
    setScenarios((prev) => {
      const source = prev.find((s) => s.id === id)
      if (!source) return prev
      const now = new Date().toISOString()
      const copy: SavedScenario = {
        ...structuredClone(source),
        id: uid(),
        name: `${source.name} (copy)`,
        createdAt: now,
        updatedAt: now,
      }
      return [copy, ...prev]
    })
  }, [])

  const deleteScenario = useCallback((id: string) => {
    const ok = window.confirm('Delete this saved scenario?')
    if (!ok) return
    setScenarios((prev) => prev.filter((s) => s.id !== id))
  }, [])

  const loadScenario = useCallback(
    (id: string) => {
      const source = scenarios.find((s) => s.id === id)
      if (!source) return
      setLifestyle(structuredClone(source.lifestyle))
      if (source.moving) setMovingState(structuredClone(source.moving))
      if (source.salary) setSalaryState(structuredClone(source.salary))
    },
    [scenarios],
  )

  const setSettings = useCallback((patch: Partial<AppSettings>) => {
    setSettingsState((prev) => ({ ...prev, ...patch }))
  }, [])

  const dashboard = useMemo(() => computeDashboard(lifestyle), [lifestyle])

  const fxRates = useMemo(
    () =>
      getEffectiveRates(undefined, settings.manualFxRates, settings.useManualFx),
    [settings.manualFxRates, settings.useManualFx],
  )

  const value = useMemo<AppContextValue>(
    () => ({
      lifestyle,
      setConfig,
      setCategories,
      updateCategory,
      applyLifestylePreset,
      replaceLifestyle,
      dashboard,
      whatIf,
      setWhatIf,
      applyWhatIfAsCurrent,
      moving,
      setMoving,
      salary,
      setSalary,
      scenarios,
      saveScenario,
      renameScenario,
      duplicateScenario,
      deleteScenario,
      loadScenario,
      settings,
      setSettings,
      fxRates,
    }),
    [
      lifestyle,
      setConfig,
      setCategories,
      updateCategory,
      applyLifestylePreset,
      replaceLifestyle,
      dashboard,
      whatIf,
      setWhatIf,
      applyWhatIfAsCurrent,
      moving,
      setMoving,
      salary,
      setSalary,
      scenarios,
      saveScenario,
      renameScenario,
      duplicateScenario,
      deleteScenario,
      loadScenario,
      settings,
      setSettings,
      fxRates,
    ],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
