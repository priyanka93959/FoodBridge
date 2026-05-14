// Accessibility utilities for keyboard navigation and ARIA management

export const KEYS = {
  ENTER: 'Enter',
  ESCAPE: 'Escape',
  TAB: 'Tab',
  SPACE: ' ',
  ARROW_UP: 'ArrowUp',
  ARROW_DOWN: 'ArrowDown',
  ARROW_LEFT: 'ArrowLeft',
  ARROW_RIGHT: 'ArrowRight',
} as const

// Hook for handling keyboard navigation
export function useKeyboardNavigation(onEscape?: () => void, onEnter?: () => void) {
  return (event: React.KeyboardEvent) => {
    if (event.key === KEYS.ESCAPE && onEscape) {
      event.preventDefault()
      onEscape()
    }
    if (event.key === KEYS.ENTER && onEnter) {
      event.preventDefault()
      onEnter()
    }
  }
}

// Focus management utilities
export const focusUtils = {
  trapFocus: (container: HTMLElement) => {
    const focusableElements = container.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    )
    const firstElement = focusableElements[0] as HTMLElement
    const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement

    return (event: KeyboardEvent) => {
      if (event.key !== KEYS.TAB) return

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
  },

  restoreFocus: (previousElement: HTMLElement) => {
    previousElement?.focus()
  },
}

// ARIA label helpers
export const ariaLabels = {
  button: (label: string) => ({
    'aria-label': label,
  }),

  menu: (isOpen: boolean) => ({
    'aria-expanded': isOpen,
    role: 'button',
  }),

  dialog: (isOpen: boolean) => ({
    role: 'dialog',
    'aria-modal': true,
    'aria-hidden': !isOpen,
  }),

  loading: (isLoading: boolean) => ({
    'aria-busy': isLoading,
    'aria-label': isLoading ? 'Loading' : undefined,
  }),

  error: (hasError: boolean, message?: string) => ({
    'aria-invalid': hasError,
    'aria-describedby': hasError && message ? `error-${message}` : undefined,
  }),

  live: (politeness: 'polite' | 'assertive' = 'polite') => ({
    role: 'status',
    'aria-live': politeness,
    'aria-atomic': true,
  }),

  required: () => ({
    'aria-required': true,
    required: true,
  }),

  disabled: (isDisabled: boolean) => ({
    'aria-disabled': isDisabled,
    disabled: isDisabled,
  }),

  count: (current: number, total: number) => ({
    'aria-label': `${current} of ${total}`,
  }),

  expanded: (isExpanded: boolean) => ({
    'aria-expanded': isExpanded,
  }),

  describedBy: (id: string) => ({
    'aria-describedby': id,
  }),

  labelledBy: (id: string) => ({
    'aria-labelledby': id,
  }),
}

// Color contrast utilities
export const contrastUtils = {
  // WCAG AA standard: 4.5:1 for normal text, 3:1 for large text
  validateContrast: (color1: string, color2: string): boolean => {
    const lum1 = getLuminance(color1)
    const lum2 = getLuminance(color2)
    const contrast = (Math.max(lum1, lum2) + 0.05) / (Math.min(lum1, lum2) + 0.05)
    return contrast >= 4.5
  },

  // Get relative luminance (used for contrast ratio calculation)
  getLuminance: (color: string): number => {
    const [r, g, b] = hexToRgb(color)
    const [rs, gs, bs] = [r, g, b].map((channel) => {
      channel = channel / 255
      return channel <= 0.03928 ? channel / 12.92 : Math.pow((channel + 0.055) / 1.055, 2.4)
    })
    return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs
  },
}

// Helper to convert hex to RGB
function hexToRgb(hex: string): [number, number, number] {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  return result ? [parseInt(result[1], 16), parseInt(result[2], 16), parseInt(result[3], 16)] : [0, 0, 0]
}

// Get luminance helper
function getLuminance(color: string): number {
  const [r, g, b] = hexToRgb(color)
  const [rs, gs, bs] = [r, g, b].map((channel) => {
    channel = channel / 255
    return channel <= 0.03928 ? channel / 12.92 : Math.pow((channel + 0.055) / 1.055, 2.4)
  })
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs
}

// Skip link helper
export function createSkipLink(targetId: string) {
  return {
    href: `#${targetId}`,
    className: 'sr-only focus:not-sr-only focus:absolute focus:top-0 focus:left-0 focus:z-50 focus:bg-primary focus:text-primary-foreground focus:px-4 focus:py-2',
  }
}
