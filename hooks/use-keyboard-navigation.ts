'use client'

import { useEffect, useRef } from 'react'
import { KEYS, focusUtils } from '@/lib/accessibility'

export function useKeyboardNavigation(isOpen: boolean, onClose?: () => void) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isOpen || !containerRef.current) return

    const handleKeyDown = (event: KeyboardEvent) => {
      // Close on Escape
      if (event.key === KEYS.ESCAPE && onClose) {
        event.preventDefault()
        onClose()
      }

      // Tab trap for focus management
      const focusableElements = containerRef.current?.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      )

      if (focusableElements && focusableElements.length > 0) {
        const firstElement = focusableElements[0] as HTMLElement
        const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement

        if (event.key === KEYS.TAB) {
          if (event.shiftKey) {
            if (document.activeElement === firstElement) {
              event.preventDefault()
              lastElement?.focus()
            }
          } else {
            if (document.activeElement === lastElement) {
              event.preventDefault()
              firstElement?.focus()
            }
          }
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  return containerRef
}

// Hook for arrow key navigation (for menus, select dropdowns, etc.)
export function useArrowKeyNavigation(
  items: HTMLElement[] | null,
  onSelect?: (index: number) => void
) {
  const currentIndexRef = useRef<number>(0)

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (!items || items.length === 0) return

    switch (event.key) {
      case KEYS.ARROW_DOWN:
        event.preventDefault()
        currentIndexRef.current = (currentIndexRef.current + 1) % items.length
        items[currentIndexRef.current]?.focus()
        break

      case KEYS.ARROW_UP:
        event.preventDefault()
        currentIndexRef.current = (currentIndexRef.current - 1 + items.length) % items.length
        items[currentIndexRef.current]?.focus()
        break

      case KEYS.ENTER:
      case KEYS.SPACE:
        event.preventDefault()
        onSelect?.(currentIndexRef.current)
        items[currentIndexRef.current]?.click()
        break

      default:
        break
    }
  }

  return { handleKeyDown }
}

// Hook for form navigation (Tab between fields)
export function useFormKeyboardNavigation() {
  return (event: React.KeyboardEvent<HTMLFormElement>) => {
    // Let browser handle natural Tab behavior
    // This is mainly a placeholder for future enhancements
    if (event.key === KEYS.ENTER && event.ctrlKey) {
      // Could submit form on Ctrl+Enter
      event.currentTarget.submit()
    }
  }
}
