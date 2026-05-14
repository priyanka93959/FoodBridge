'use client'

import useSWR, { SWRConfiguration } from 'swr'
import { createClient } from '@/lib/supabase/client'
import { Donation, FoodRequest, VolunteerTask, UserProfile, DashboardStats } from '@/types'
import { AppError, ErrorCodes } from '@/lib/error-handler'

const supabase = createClient()

// Generic fetcher with error handling
const fetcher = async <T,>(query: () => Promise<{ data: T | null; error: any }>): Promise<T> => {
  const { data, error } = await query()
  if (error) {
    throw new AppError(ErrorCodes.DB_QUERY_FAILED, error.message || 'Failed to fetch data', error)
  }
  if (!data) {
    throw new AppError(ErrorCodes.DB_NOT_FOUND, 'Data not found')
  }
  return data
}

// Donation hooks
export function useDonations(userId?: string, options?: SWRConfiguration) {
  return useSWR<Donation[]>(
    userId ? `donations:${userId}` : null,
    () =>
      fetcher(() =>
        supabase
          .from('donations')
          .select('*')
          .eq('donor_id', userId)
          .order('created_at', { ascending: false })
      ),
    {
      revalidateOnFocus: false,
      dedupingInterval: 60000,
      ...options,
    }
  )
}

export function useDonationById(donationId: string | null, options?: SWRConfiguration) {
  return useSWR<Donation>(
    donationId ? `donation:${donationId}` : null,
    () =>
      fetcher(() =>
        supabase
          .from('donations')
          .select('*, donor:profiles(*)')
          .eq('id', donationId)
          .single()
      ),
    {
      revalidateOnFocus: false,
      dedupingInterval: 60000,
      ...options,
    }
  )
}

export function useAvailableDonations(options?: SWRConfiguration) {
  return useSWR<Donation[]>(
    'donations:available',
    () =>
      fetcher(() =>
        supabase
          .from('donations')
          .select('*, donor:profiles(*)')
          .eq('status', 'available')
          .order('created_at', { ascending: false })
      ),
    {
      revalidateOnFocus: false,
      dedupingInterval: 30000,
      ...options,
    }
  )
}

// Food Request hooks
export function useFoodRequests(ngoId?: string, options?: SWRConfiguration) {
  return useSWR<FoodRequest[]>(
    ngoId ? `requests:${ngoId}` : null,
    () =>
      fetcher(() =>
        supabase
          .from('food_requests')
          .select('*')
          .eq('ngo_id', ngoId)
          .order('created_at', { ascending: false })
      ),
    {
      revalidateOnFocus: false,
      dedupingInterval: 60000,
      ...options,
    }
  )
}

export function useOpenRequests(options?: SWRConfiguration) {
  return useSWR<FoodRequest[]>(
    'requests:open',
    () =>
      fetcher(() =>
        supabase
          .from('food_requests')
          .select('*, ngo:profiles(*)')
          .eq('status', 'open')
          .order('urgency', { ascending: false })
      ),
    {
      revalidateOnFocus: false,
      dedupingInterval: 30000,
      ...options,
    }
  )
}

// Volunteer Task hooks
export function useVolunteerTasks(options?: SWRConfiguration) {
  return useSWR<VolunteerTask[]>(
    'tasks:all',
    () =>
      fetcher(() =>
        supabase
          .from('volunteer_tasks')
          .select('*, creator:profiles(*)')
          .eq('status', 'open')
          .order('date_time', { ascending: true })
      ),
    {
      revalidateOnFocus: false,
      dedupingInterval: 30000,
      ...options,
    }
  )
}

export function useMyVolunteerTasks(userId: string, options?: SWRConfiguration) {
  return useSWR<VolunteerTask[]>(
    userId ? `tasks:${userId}` : null,
    () =>
      fetcher(() =>
        supabase
          .from('volunteer_signups')
          .select('task_id, volunteer_tasks(*)')
          .eq('volunteer_id', userId)
      ),
    {
      revalidateOnFocus: false,
      dedupingInterval: 60000,
      ...options,
    }
  )
}

// Dashboard Stats hooks
export function useDashboardStats(userId: string, options?: SWRConfiguration) {
  return useSWR<DashboardStats>(
    userId ? `stats:${userId}` : null,
    async () => {
      const [donations, tasks, signups] = await Promise.all([
        supabase
          .from('donations')
          .select('status, quantity')
          .eq('donor_id', userId),
        supabase
          .from('volunteer_tasks')
          .select('status')
          .eq('created_by', userId),
        supabase
          .from('volunteer_signups')
          .select('status')
          .eq('volunteer_id', userId),
      ])

      return {
        totalDonations: donations.data?.length || 0,
        activeDonations: donations.data?.filter((d) => d.status === 'available').length || 0,
        completedDonations: donations.data?.filter((d) => d.status === 'completed').length || 0,
        totalReceived: donations.data?.reduce((sum, d) => sum + (d.quantity || 0), 0) || 0,
        volunteersEngaged: new Set(signups.data?.map((s) => s.volunteer_id)).size || 0,
        tasksCompleted: tasks.data?.filter((t) => t.status === 'completed').length || 0,
        impactMetrics: {
          foodSaved: donations.data?.reduce((sum, d) => sum + (d.quantity || 0), 0) || 0,
          peopleFed: Math.floor((donations.data?.reduce((sum, d) => sum + (d.quantity || 0), 0) || 0) / 10),
          wasteReduced: donations.data?.filter((d) => d.status === 'completed').length || 0,
        },
      }
    },
    {
      revalidateOnFocus: false,
      dedupingInterval: 120000,
      ...options,
    }
  )
}

// Wrapper functions for backward compatibility with existing components

export function useAllDonations(options?: SWRConfiguration) {
  const { data, error, isLoading } = useSWR<Donation[]>(
    'donations:available',
    () =>
      fetcher(() =>
        supabase
          .from('donations')
          .select('*')
          .eq('status', 'available')
      ),
    {
      revalidateOnFocus: false,
      dedupingInterval: 30000,
      ...options,
    }
  )
  return { donations: data || [], isLoading, error, mutate: () => {} }
}

export function useFoodRequestsCompat(ngoId?: string, options?: SWRConfiguration) {
  const { data, error, isLoading } = useFoodRequests(ngoId, options)
  return { requests: data || [], isLoading, error, mutate: () => {} }
}

export function useDashboardStatsCompat(userId: string, role: string) {
  const { data, isLoading, error } = useDashboardStats(userId)
  return {
    stats: data || {},
    isLoading,
    error,
  }
}

export function useVolunteerSignups(volunteerId?: string, options?: SWRConfiguration) {
  const { data, error, isLoading } = useSWR(
    volunteerId ? `signups:${volunteerId}` : null,
    () =>
      fetcher(() =>
        supabase
          .from('volunteer_signups')
          .select('*')
          .eq('volunteer_id', volunteerId)
      ),
    {
      revalidateOnFocus: false,
      dedupingInterval: 60000,
      ...options,
    }
  )
  return { signups: data || [], isLoading, error, mutate: () => {} }
}
