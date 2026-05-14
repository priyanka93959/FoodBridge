// Route protection utilities and hooks

import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { UserProfile } from '@/types'

interface UseAuthProtectionOptions {
  requiredRole?: string
  redirectTo?: string
}

export function useAuthProtection(options?: UseAuthProtectionOptions) {
  const router = useRouter()
  const supabase = createClient()
  const [user, setUser] = useState<UserProfile | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const {
          data: { user: authUser },
        } = await supabase.auth.getUser()

        if (!authUser) {
          router.push('/auth/login')
          return
        }

        // Fetch user profile
        const { data: profile, error: profileError } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', authUser.id)
          .single()

        if (profileError || !profile) {
          setError('Failed to load user profile')
          router.push('/auth/login')
          return
        }

        // Check role if required
        if (options?.requiredRole && profile.role !== options.requiredRole) {
          setError('You do not have permission to access this page')
          router.push('/auth/login')
          return
        }

        setUser(profile as UserProfile)
        setError(null)
      } catch (err) {
        console.error('[v0] Auth check failed:', err)
        setError('Authentication failed')
        router.push('/auth/login')
      } finally {
        setIsLoading(false)
      }
    }

    checkAuth()
  }, [router, supabase, options?.requiredRole])

  return { user, isLoading, error }
}

// Hook for checking if user is authenticated (no redirect)
export function useAuthStatus() {
  const supabase = createClient()
  const [user, setUser] = useState<UserProfile | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const getUser = async () => {
      try {
        const {
          data: { user: authUser },
        } = await supabase.auth.getUser()

        if (authUser) {
          const { data: profile } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', authUser.id)
            .single()

          setUser(profile as UserProfile)
        }
      } catch (err) {
        console.error('[v0] Failed to get user:', err)
      } finally {
        setIsLoading(false)
      }
    }

    getUser()
  }, [supabase])

  return { user, isLoading }
}

// Hook for logout
export function useLogout() {
  const router = useRouter()
  const supabase = createClient()

  const logout = async () => {
    try {
      await supabase.auth.signOut()
      router.push('/auth/login')
    } catch (err) {
      console.error('[v0] Logout failed:', err)
    }
  }

  return { logout }
}
