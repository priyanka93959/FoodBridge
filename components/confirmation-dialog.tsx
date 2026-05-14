'use client'

import React, { useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { useKeyboardNavigation, KEYS, focusUtils, ariaLabels } from '@/lib/accessibility'

interface ConfirmationDialogProps {
  isOpen: boolean
  title: string
  description: string
  confirmText?: string
  cancelText?: string
  isDangerous?: boolean
  onConfirm: () => void | Promise<void>
  onCancel: () => void
  isLoading?: boolean
}

export function ConfirmationDialog({
  isOpen,
  title,
  description,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  isDangerous = false,
  onConfirm,
  onCancel,
  isLoading = false,
}: ConfirmationDialogProps) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement as HTMLElement
      const confirmButton = dialogRef.current?.querySelector('[data-action="confirm"]') as HTMLElement
      confirmButton?.focus()

      const handleKeyDown = focusUtils.trapFocus(dialogRef.current!)
      dialogRef.current?.addEventListener('keydown', handleKeyDown as any)

      return () => {
        dialogRef.current?.removeEventListener('keydown', handleKeyDown as any)
      }
    } else if (previousFocusRef.current) {
      focusUtils.restoreFocus(previousFocusRef.current)
    }
  }, [isOpen])

  const handleKeyDown = useKeyboardNavigation(onCancel)

  const handleConfirm = async () => {
    await onConfirm()
  }

  if (!isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-40 transition-opacity duration-300"
        onClick={onCancel}
        aria-hidden="true"
      />

      {/* Dialog */}
      <div
        ref={dialogRef}
        role="alertdialog"
        aria-labelledby="dialog-title"
        aria-describedby="dialog-description"
        aria-modal="true"
        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 bg-card border border-border rounded-lg shadow-lg p-6 max-w-md w-11/12 animate-bounce-in"
        onKeyDown={handleKeyDown}
      >
        {/* Title */}
        <h2
          id="dialog-title"
          className="text-lg font-semibold text-foreground mb-2"
        >
          {title}
        </h2>

        {/* Description */}
        <p
          id="dialog-description"
          className="text-sm text-muted-foreground mb-6"
        >
          {description}
        </p>

        {/* Buttons */}
        <div className="flex gap-3 justify-end">
          <Button
            variant="outline"
            onClick={onCancel}
            disabled={isLoading}
            className="transition-all duration-200"
          >
            {cancelText}
          </Button>
          <Button
            onClick={handleConfirm}
            disabled={isLoading}
            data-action="confirm"
            className={`transition-all duration-200 ${
              isDangerous
                ? 'bg-destructive hover:bg-destructive/90'
                : 'bg-primary hover:bg-primary/90'
            }`}
            {...ariaLabels.loading(isLoading)}
          >
            {isLoading ? 'Processing...' : confirmText}
          </Button>
        </div>
      </div>
    </>
  )
}
