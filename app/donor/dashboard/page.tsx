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
  PieChart,
  Pie,
  Cell,
} from 'recharts'
import {
  Heart,
  TrendingUp,
  Users,
  Utensils,
  Plus,
  ArrowRight,
  Loader2,
} from 'lucide-react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { useDonations, useDashboardStats } from '@/hooks/use-data'

const COLORS = ['#10b981', '#f97316']

export default function DonorDashboard() {
  const router = useRouter()
  const supabase = createClient()
  const [userId, setUserId] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const { data: donations = [], isLoading: donationsLoading } = useDonations(userId || undefined)
  const { data: stats = {}, isLoading: statsLoading } = useDashboardStats(userId || '', 'donor')

  useEffect(() => {
    const getUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) {
        router.push('/auth/login')
        return
      }

      setUserId(user.id)
      setLoading(false)
    }

    getUser()
  }, [supabase, router])

  if (loading || donationsLoading || statsLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-screen">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      </DashboardLayout>
    )
  }

  // Sample chart data (in production, aggregate from donations)
  const donationData = [
    { month: 'Jan', donations: 12, meals: 240 },
    { month: 'Feb', donations: 19, meals: 380 },
    { month: 'Mar', donations: 15, meals: 300 },
    { month: 'Apr', donations: 25, meals: 500 },
    { month: 'May', donations: 22, meals: 440 },
    { month: 'Jun', donations: Math.max(stats.totalDonations || 0, 30), meals: (stats.totalDonations || 0) * 20 },
  ]

  const impactData = [
    { name: 'Total Donations', value: stats.totalDonations || 0 },
    { name: 'Claimed Donations', value: stats.claimedDonations || 0 },
  ]

  const recentDonations = donations.slice(0, 5).map((donation: any) => ({
    id: donation.id,
    type: donation.item_type,
    quantity: `${donation.quantity} ${donation.unit}`,
    status: donation.status,
    date: new Date(donation.created_at).toLocaleDateString(),
    location: donation.pickup_location,
  }))

  return (
    <DashboardLayout>
      <div className="p-6 space-y-8">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Welcome back, Donor!</h1>
            <p className="text-muted-foreground mt-1">Track your food donations and impact</p>
          </div>
          <Link href="/donor/donate">
            <Button className="bg-gradient-to-r from-primary to-secondary">
              <Plus className="w-4 h-4 mr-2" />
              New Donation
            </Button>
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-gradient-to-br from-primary/10 to-transparent border-primary/20 p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium">Total Donations</p>
                <p className="text-3xl font-bold text-foreground mt-2">{stats.totalDonations || 0}</p>
              </div>
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                <Utensils className="w-6 h-6 text-primary" />
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-4 flex items-center gap-1">
              <TrendingUp className="w-3 h-3 text-green-500" />
              Up from last month
            </p>
          </Card>

          <Card className="bg-gradient-to-br from-secondary/10 to-transparent border-secondary/20 p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium">Claimed Donations</p>
                <p className="text-3xl font-bold text-foreground mt-2">{stats.claimedDonations || 0}</p>
              </div>
              <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center">
                <Heart className="w-6 h-6 text-secondary" />
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-4">
              {stats.totalDonations ? Math.round(((stats.claimedDonations || 0) / stats.totalDonations) * 100) : 0}% of donations claimed
            </p>
          </Card>

          <Card className="bg-gradient-to-br from-accent/10 to-transparent border-accent/20 p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium">Estimated Meals</p>
                <p className="text-3xl font-bold text-foreground mt-2">{(stats.totalDonations || 0) * 20}</p>
              </div>
              <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-accent" />
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-4">Based on your contributions</p>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Donation Trend */}
          <Card className="lg:col-span-2 p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Donation Trend</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={donationData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis stroke="var(--muted-foreground)" />
                <YAxis stroke="var(--muted-foreground)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--card)',
                    border: '1px solid var(--border)',
                    borderRadius: '0.5rem',
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="donations"
                  stroke="var(--primary)"
                  strokeWidth={2}
                  dot={{ fill: 'var(--primary)', r: 5 }}
                />
                <Line
                  type="monotone"
                  dataKey="meals"
                  stroke="var(--secondary)"
                  strokeWidth={2}
                  dot={{ fill: 'var(--secondary)', r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          {/* Impact Distribution */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Impact</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={impactData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {impactData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Recent Donations */}
        <Card className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-foreground">Recent Donations</h3>
            <Link href="/donor/donations" className="text-primary hover:text-primary/80 text-sm font-medium flex items-center gap-1">
              View all <ArrowRight className="w-3 h-3" />
            </Link>
          </div>

          {recentDonations.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <p>No donations yet. Start by creating your first donation!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {recentDonations.map((donation: any) => (
                <div key={donation.id} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg hover:bg-muted transition-colors">
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{donation.type}</p>
                    <p className="text-sm text-muted-foreground">{donation.quantity} • {donation.location}</p>
                  </div>
                  <div className="text-right">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                      donation.status === 'available'
                        ? 'bg-green-500/20 text-green-700'
                        : donation.status === 'claimed'
                        ? 'bg-blue-500/20 text-blue-700'
                        : 'bg-gray-500/20 text-gray-700'
                    }`}>
                      {donation.status.charAt(0).toUpperCase() + donation.status.slice(1)}
                    </span>
                    <p className="text-xs text-muted-foreground mt-1">{donation.date}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </DashboardLayout>
  )
}
