import { ReactNode } from 'react'

export class AppError extends Error {
  constructor(
    public code: string,
    public message: string,
    public details?: Record<string, any>
  ) {
    super(message)
    this.name = 'AppError'
  }
}

export const ErrorCodes = {
  // Auth errors
  AUTH_INVALID_CREDENTIALS: 'AUTH_INVALID_CREDENTIALS',
  AUTH_SESSION_EXPIRED: 'AUTH_SESSION_EXPIRED',
  AUTH_UNAUTHORIZED: 'AUTH_UNAUTHORIZED',
  AUTH_EMAIL_NOT_VERIFIED: 'AUTH_EMAIL_NOT_VERIFIED',

  // Database errors
  DB_QUERY_FAILED: 'DB_QUERY_FAILED',
  DB_CONSTRAINT_VIOLATION: 'DB_CONSTRAINT_VIOLATION',
  DB_NOT_FOUND: 'DB_NOT_FOUND',

  // API errors
  API_RATE_LIMIT: 'API_RATE_LIMIT',
  API_NETWORK_ERROR: 'API_NETWORK_ERROR',
  API_SERVER_ERROR: 'API_SERVER_ERROR',

  // Validation errors
  VALIDATION_FAILED: 'VALIDATION_FAILED',
  INVALID_INPUT: 'INVALID_INPUT',

  // General errors
  UNKNOWN_ERROR: 'UNKNOWN_ERROR',
} as const

export const ErrorMessages: Record<string, string> = {
  [ErrorCodes.AUTH_INVALID_CREDENTIALS]: 'Invalid email or password. Please try again.',
  [ErrorCodes.AUTH_SESSION_EXPIRED]: 'Your session has expired. Please sign in again.',
  [ErrorCodes.AUTH_UNAUTHORIZED]: 'You are not authorized to perform this action.',
  [ErrorCodes.AUTH_EMAIL_NOT_VERIFIED]: 'Please verify your email to continue.',
  [ErrorCodes.DB_QUERY_FAILED]: 'Failed to fetch data. Please try again later.',
  [ErrorCodes.DB_NOT_FOUND]: 'The requested resource was not found.',
  [ErrorCodes.API_RATE_LIMIT]: 'Too many requests. Please wait a moment and try again.',
  [ErrorCodes.API_NETWORK_ERROR]: 'Network error. Please check your connection and try again.',
  [ErrorCodes.API_SERVER_ERROR]: 'Server error. Our team has been notified. Please try again later.',
  [ErrorCodes.VALIDATION_FAILED]: 'Please check your input and try again.',
  [ErrorCodes.INVALID_INPUT]: 'Invalid input provided.',
  [ErrorCodes.UNKNOWN_ERROR]: 'An unexpected error occurred. Please try again.',
}

export function getErrorMessage(error: unknown): string {
  if (error instanceof AppError) {
    return ErrorMessages[error.code] || error.message
  }
  if (error instanceof Error) {
    return error.message
  }
  return ErrorMessages[ErrorCodes.UNKNOWN_ERROR]
}

export function createError(
  code: string,
  message?: string,
  details?: Record<string, any>
): AppError {
  return new AppError(code, message || ErrorMessages[code] || 'Unknown error', details)
}

// Hook for handling errors in components
export function useErrorHandler() {
  const handleError = (error: unknown, context?: string) => {
    console.error(`[v0] Error in ${context}:`, error)
    const message = getErrorMessage(error)
    return message
  }

  return { handleError, getErrorMessage }
}
