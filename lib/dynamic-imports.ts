import dynamic from 'next/dynamic'
import { ComponentType } from 'react'
import { SkeletonDashboard } from '@/components/skeleton-loaders'

// Loading fallback component
const LoadingFallback = () => (
  <div className="p-6">
    <SkeletonDashboard />
  </div>
)

// Dynamic component imports with code splitting
export const DonorDashboard = dynamic(
  () => import('@/app/donor/dashboard/page').then((mod) => mod.default),
  {
    loading: LoadingFallback,
    ssr: true,
  }
)

export const NgoDashboard = dynamic(
  () => import('@/app/ngo/dashboard/page').then((mod) => mod.default),
  {
    loading: LoadingFallback,
    ssr: true,
  }
)

export const VolunteerDashboard = dynamic(
  () => import('@/app/volunteer/dashboard/page').then((mod) => mod.default),
  {
    loading: LoadingFallback,
    ssr: true,
  }
)

export const AdminDashboard = dynamic(
  () => import('@/app/admin/dashboard/page').then((mod) => mod.default),
  {
    loading: LoadingFallback,
    ssr: true,
  }
)

// Chart components
export const BarChartComponent = dynamic(
  () => import('@/components/ui/chart').then((mod) => mod.BarChart),
  {
    loading: () => <div className="h-64 bg-muted animate-pulse rounded" />,
    ssr: false,
  }
)

export const LineChartComponent = dynamic(
  () => import('@/components/ui/chart').then((mod) => mod.LineChart),
  {
    loading: () => <div className="h-64 bg-muted animate-pulse rounded" />,
    ssr: false,
  }
)

// Modal components
export const ConfirmationDialog = dynamic(
  () => import('@/components/ui/dialog').then((mod) => mod.Dialog),
  {
    loading: null,
    ssr: false,
  }
)

// Heavy feature components
export const MapComponent = dynamic(
  () => import('@/components/map').then((mod) => mod.Map),
  {
    loading: () => <div className="h-96 bg-muted animate-pulse rounded" />,
    ssr: false,
  }
)

// Helper function to create dynamic imports with consistent config
export function createDynamicComponent<P = {}>(
  loader: () => Promise<{ default: ComponentType<P> }>,
  options?: {
    loading?: ComponentType<any>
    ssr?: boolean
  }
) {
  return dynamic(loader, {
    loading: options?.loading || LoadingFallback,
    ssr: options?.ssr !== false,
  })
}
