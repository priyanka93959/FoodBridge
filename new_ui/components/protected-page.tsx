'use client'

import { ReactNode } from 'react'
import { useAuthProtection } from '@/lib/auth-protection'
import { Spinner } from '@/components/ui/spinner'
import { ErrorBoundary } from '@/components/error-boundary'

interface ProtectedPageProps {
  children: ReactNode
  requiredRole?: string
}

export function ProtectedPage({ children, requiredRole }: ProtectedPageProps) {
  const { user, isLoading, error } = useAuthProtection({ requiredRole })

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-muted/30">
        <div className="text-center space-y-4">
          <Spinner className="w-12 h-12" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  if (error || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-muted/30 p-4">
        <div className="text-center space-y-4 max-w-md">
          <p className="text-destructive font-semibold">Access Denied</p>
          <p className="text-muted-foreground">{error || 'You are not authorized to access this page.'}</p>
        </div>
      </div>
    )
  }

  return <ErrorBoundary>{children}</ErrorBoundary>
}
