import { useState, useEffect, useCallback } from 'react'

function serializeToBase64(obj: Record<string, string | number>): string {
  try {
    return btoa(JSON.stringify(obj))
  } catch {
    return ''
  }
}

function deserializeFromBase64<T>(str: string): T | null {
  try {
    return JSON.parse(atob(str))
  } catch {
    return null
  }
}

export function parseCalculatorState<T extends Record<string, string | number>>(
  searchParams: URLSearchParams,
  paramKey: string,
  defaults: T
): T {
  const encoded = searchParams.get(paramKey)
  if (!encoded) return defaults

  const decoded = deserializeFromBase64<T>(encoded)
  if (!decoded) return defaults

  const result = { ...defaults }
  for (const key of Object.keys(defaults)) {
    if (key in decoded) {
      result[key as keyof T] = decoded[key as keyof T]
    }
  }

  return result
}

export function encodeCalculatorState<T extends Record<string, string | number>>(
  state: T,
  paramKey: string
): string {
  const encoded = serializeToBase64(state)
  return `${paramKey}=${encodeURIComponent(encoded)}`
}

export function useCalculatorUrlState<T extends Record<string, string | number>>(
  paramKey: string,
  defaults: T,
  onStateChange?: (state: T) => void
) {
  const [state, setState] = useState<T>(() => {
    if (typeof window === 'undefined') return defaults
    const params = new URLSearchParams(window.location.search)
    return parseCalculatorState(params, paramKey, defaults)
  })

  useEffect(() => {
    onStateChange?.(state)
  }, [state, onStateChange])

  const updateState = useCallback((updates: Partial<T>) => {
    setState(prev => ({ ...prev, ...updates }))
  }, [])

  const getShareUrl = useCallback(() => {
    const params = new URLSearchParams()
    params.set(paramKey, serializeToBase64(state))
    return `${window.location.origin}${window.location.pathname}?${params.toString()}`
  }, [state, paramKey])

  const copyShareUrl = useCallback(async () => {
    const url = getShareUrl()
    try {
      await navigator.clipboard.writeText(url)
      return true
    } catch {
      return false
    }
  }, [getShareUrl])

  return {
    state,
    updateState,
    getShareUrl,
    copyShareUrl,
  }
}