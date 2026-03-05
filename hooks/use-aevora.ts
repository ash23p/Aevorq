"use client"

import { useState, useEffect, useCallback } from 'react'
import { getState, setState, type AppState } from '@/lib/store'

export function useAevora() {
  const [state, setLocalState] = useState<AppState>(getState)

  useEffect(() => {
    const handler = () => setLocalState(getState())
    window.addEventListener('aevora-state-change', handler)
    window.addEventListener('storage', handler)
    return () => {
      window.removeEventListener('aevora-state-change', handler)
      window.removeEventListener('storage', handler)
    }
  }, [])

  const update = useCallback((partial: Partial<AppState>) => {
    const next = setState(partial)
    setLocalState(next)
  }, [])

  return { state, update }
}
