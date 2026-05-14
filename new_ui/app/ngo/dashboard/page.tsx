'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { DashboardLayout } from '@/components/dashboard-layout'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import {
  Heart,
  MapPin,
  Users,
  Utensils,
  Plus,
  ArrowRight,
  TrendingUp,
  Loader2,
} from 'lucide-react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { useFoodRequests, useAllDonations, useDashboardStats } from '@/hooks/use-data'

export default function NGODashboard() {
  const router = useRouter()
  const supabase = createClient()
  const [userId, setUserId] = useState<string | null>(null)
  const [profile, setProfile] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const { requests, isLoading: requestsLoading } = useFoodRequests(userId || undefined)
  const { donations } = useAllDonations()
  const { stats } = useDashboardStats(userId || '', 'ngo')

  useEffect(() => {
    const getUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) {
        router.push('/auth/login')
        return
      }

      // Fetch profile
      const { data: profileData } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single()

      setProfile(profileData)
      setUserId(user.id)
      setLoading(false)
    }

    getUser()
  }, [supabase, router])

  if (loading || requestsLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-screen">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      </DashboardLayout>
    )
  }

  const requestData = [
    { week: 'Week 1', requests: 8, fulfilled: 7 },
    { week: 'Week 2', requests: 12, fulfilled: 10 },
    { week: 'Week 3', requests: 15, fulfilled: 13 },
    { week: 'Week 4', requests: (stats.totalRequests || 0), fulfilled: (stats.totalRequests || 0) - 2 },
  ]

  const availableFoodItems = donations.slice(0, 5).map((item: any) => ({
    id: item.id,
    donor: item.profiles?.organization_name || `${item.profiles?.first_name} ${item.profiles?.last_name}`,
    type: item.item_type,
    quantity: `${item.quantity} ${item.unit || 'units'}`,
    location: item.pickup_location || 'Location TBD',
    expiry: item.best_before_date ? new Date(item.best_before_date).toLocaleDateString() : 'Not specified',
    status: item.status,
  }))

  const stats_grid = [
    {
      title: 'Active Requests',
      value: stats.totalRequests || '0',
      change: '+4',
      icon: Heart,
      color: 'from-primary',
    },
    {
      title: 'Available Donations',
      value: stats.availableDonations || '0',
      change: '+8',
      icon: Utensils,
      color: 'from-secondary',
    },
    {
      title: 'People Served',
      value: '580',
      change: '+120',
      icon: Users,
      color: 'from-accent',
    },
    {
      title: 'Connected Donors',
      value: '42',
      change: '+8',
      icon: TrendingUp,
      color: 'from-primary',
    },
  ]

  return (
    <DashboardLayout>
      <div className="p-6 space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">
              Welcome back, {profile?.organization_name || 'Organization'}!
            </h1>
            <p className="text-muted-foreground mt-2">
              Manage food requests and connect with donors
            </p>
          </div>
          <Link href="/ngo/food-requests">
            <Button className="bg-gradient-to-r from-primary to-secondary hover:shadow-lg gap-2">
              <Plus className="w-5 h-5" />
              New Request
            </Button>
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats_grid.map((stat) => {
            const Icon = stat.icon
            return (
              <Card
                key={stat.title}
                className="p-6 border border-border bg-card hover:shadow-lg transition-all duration-300 group cursor-pointer"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${stat.color} to-transparent opacity-80 flex items-center justify-center`}>
                    <Icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <span className="text-xs font-semibold text-primary bg-primary/20 px-2 py-1 rounded-full">
                    {stat.change}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mb-1">{stat.title}</p>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              </Card>
            )
          })}
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Request Trends */}
          <Card className="p-6 border border-border bg-card">
            <h3 className="font-semibold text-foreground mb-6">Request Trends</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={requestData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis stroke="var(--muted-foreground)" />
                <YAxis stroke="var(--muted-foreground)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--card)',
                    border: '1px solid var(--border)',
                    borderRadius: '8px',
                  }}
                />
                <Legend />
                <Bar
                  dataKey="requests"
                  fill="var(--primary)"
                  radius={[8, 8, 0, 0]}
                />
                <Bar
                  dataKey="fulfilled"
                  fill="var(--secondary)"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          {/* Request Status */}
          <Card className="p-6 border border-border bg-card">
            <h3 className="font-semibold text-foreground mb-6">Request Status Overview</h3>
            <div className="space-y-4">
              {[
                { label: 'Open', value: stats.totalRequests || 0, total: (stats.totalRequests || 0) + 10, color: 'text-primary' },
                { label: 'In Progress', value: 5, total: (stats.totalRequests || 0) + 10, color: 'text-accent' },
                { label: 'Fulfilled', value: 5, total: (stats.totalRequests || 0) + 10, color: 'text-green-500' },
              ].map((item) => (
                <div key={item.label}>
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm font-medium text-foreground">{item.label}</p>
                    <p className="text-sm text-muted-foreground">
                      {item.value} of {item.total}
                    </p>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${item.color === 'text-primary' ? 'bg-primary' : item.color === 'text-accent' ? 'bg-accent' : 'bg-green-500'}`}
                      style={{ width: `${item.total > 0 ? (item.value / item.total) * 100 : 0}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Available Food Items */}
        <Card className="p-6 border border-border bg-card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-semibold text-foreground">Available Food Nearby</h3>
            <Link href="/ngo/food-requests" className="text-primary hover:text-primary/80 transition-colors inline-flex items-center gap-2">
              Browse All
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="space-y-4">
            {availableFoodItems.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <p>No donations available yet. Check back soon!</p>
              </div>
            ) : (
              availableFoodItems.map((item: any) => (
                <div
                  key={item.id}
                  className="flex flex-col md:flex-row md:items-center justify-between p-4 rounded-lg border border-border/50 hover:border-border bg-muted/30 transition-all"
                >
                  <div className="flex-1 mb-4 md:mb-0">
                    <p className="font-medium text-foreground">{item.type}</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      {item.quantity} • From {item.donor}
                    </p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mt-2">
                      <MapPin className="w-3 h-3" />
                      {item.location}
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">Expires</p>
                      <p className="text-sm font-medium text-foreground">{item.expiry}</p>
                    </div>
                    <Button
                      className={`${
                        item.status === 'available'
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted text-muted-foreground'
                      }`}
                      disabled={item.status === 'claimed'}
                    >
                      {item.status === 'available' ? 'Claim Now' : 'Claimed'}
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>
        </Card>
      </div>
    </DashboardLayout>
  )
}
