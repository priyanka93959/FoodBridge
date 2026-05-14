'use client'

import { useState, useCallback } from 'react'

interface ConfirmationOptions {
  title: string
  description: string
  confirmText?: string
  cancelText?: string
  isDangerous?: boolean
}

export function useConfirmation() {
  const [state, setState] = useState({
    isOpen: false,
    title: '',
    description: '',
    confirmText: 'Confirm',
    cancelText: 'Cancel',
    isDangerous: false,
  })

  const [isLoading, setIsLoading] = useState(false)

  const confirm = useCallback(
    async (options: ConfirmationOptions): Promise<boolean> => {
      return new Promise((resolve) => {
        setState({
          isOpen: true,
          title: options.title,
          description: options.description,
          confirmText: options.confirmText || 'Confirm',
          cancelText: options.cancelText || 'Cancel',
          isDangerous: options.isDangerous || false,
        })

        const cleanup = (result: boolean) => {
          resolve(result)
          setState((prev) => ({ ...prev, isOpen: false }))
        }

        ;(window as any).__confirmResolution = cleanup
      })
    },
    []
  )

  const handleConfirm = useCallback(async () => {
    setIsLoading(true)
    try {
      ;(window as any).__confirmResolution?.(true)
    } finally {
      setIsLoading(false)
    }
  }, [])

  const handleCancel = useCallback(() => {
    ;(window as any).__confirmResolution?.(false)
  }, [])

  return {
    ...state,
    isLoading,
    confirm,
    onConfirm: handleConfirm,
    onCancel: handleCancel,
  }
}
