'use client'

import { useState, useCallback } from 'react'

export interface LoadingState {
  isLoading: boolean
  isError: boolean
  error: Error | null
}

export function useLoadingState() {
  const [state, setState] = useState<LoadingState>({
    isLoading: false,
    isError: false,
    error: null,
  })

  const startLoading = useCallback(() => {
    setState({ isLoading: true, isError: false, error: null })
  }, [])

  const stopLoading = useCallback(() => {
    setState((prev) => ({ ...prev, isLoading: false }))
  }, [])

  const setError = useCallback((error: Error | null) => {
    setState({
      isLoading: false,
      isError: !!error,
      error,
    })
  }, [])

  const reset = useCallback(() => {
    setState({ isLoading: false, isError: false, error: null })
  }, [])

  return {
    ...state,
    startLoading,
    stopLoading,
    setError,
    reset,
  }
}

export function useAsync<T, E = Error>(
  asyncFunction: () => Promise<T>,
  immediate = true
) {
  const [status, setStatus] = useState<'idle' | 'pending' | 'success' | 'error'>('idle')
  const [value, setValue] = useState<T | null>(null)
  const [error, setError] = useState<E | null>(null)

  const execute = useCallback(async () => {
    setStatus('pending')
    setValue(null)
    setError(null)
    try {
      const response = await asyncFunction()
      setValue(response)
      setStatus('success')
      return response
    } catch (error) {
      setError(error as E)
      setStatus('error')
      throw error
    }
  }, [asyncFunction])

  return {
    execute,
    status,
    value,
    error,
    isLoading: status === 'pending',
    isError: status === 'error',
    isSuccess: status === 'success',
    isIdle: status === 'idle',
  }
}
