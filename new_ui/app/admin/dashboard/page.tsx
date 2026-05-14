'use client'

import { DashboardLayout } from '@/components/dashboard-layout'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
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
  Users,
  TrendingUp,
  Heart,
  AlertCircle,
  ArrowRight,
  MoreVertical,
} from 'lucide-react'

export default function AdminDashboard() {
  // Dummy data
  const platformData = [
    { month: 'Jan', users: 240, donations: 100, ngos: 20 },
    { month: 'Feb', users: 380, donations: 150, ngos: 28 },
    { month: 'Mar', users: 300, donations: 120, ngos: 25 },
    { month: 'Apr', users: 500, donations: 220, ngos: 35 },
    { month: 'May', users: 440, donations: 180, ngos: 32 },
    { month: 'Jun', users: 600, donations: 280, ngos: 42 },
  ]

  const userTypeData = [
    { name: 'Donors', value: 1200 },
    { name: 'NGOs', value: 156 },
    { name: 'Volunteers', value: 3420 },
  ]

  const stats = [
    {
      title: 'Total Users',
      value: '4,776',
      change: '+12.5%',
      icon: Users,
    },
    {
      title: 'Total Donations',
      value: '1.2M',
      change: '+8.2%',
      icon: Heart,
    },
    {
      title: 'Active NGOs',
      value: '156',
      change: '+2.1%',
      icon: TrendingUp,
    },
    {
      title: 'Issues Reported',
      value: '12',
      change: '-3',
      icon: AlertCircle,
    },
  ]

  const recentUsers = [
    {
      id: 1,
      name: 'John Restaurant',
      type: 'Donor',
      joined: '2025-05-12',
      status: 'active',
    },
    {
      id: 2,
      name: 'Hope Community',
      type: 'NGO',
      joined: '2025-05-11',
      status: 'active',
    },
    {
      id: 3,
      name: 'Maria Volunteer',
      type: 'Volunteer',
      joined: '2025-05-10',
      status: 'active',
    },
    {
      id: 4,
      name: 'Quick Mart',
      type: 'Donor',
      joined: '2025-05-09',
      status: 'pending',
    },
  ]

  const getStatusColor = (status: string) => {
    return status === 'active'
      ? 'text-primary bg-primary/10'
      : 'text-accent bg-accent/10'
  }

  return (
    <DashboardLayout userRole="admin" userName="Admin">
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
          <p className="text-muted-foreground mt-2">
            Monitor platform performance and manage content
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <Card
                key={stat.title}
                className="p-6 border border-border bg-card hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-secondary opacity-80 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <span
                    className={`text-xs font-semibold px-2 py-1 rounded-full ${
                      stat.change.includes('+')
                        ? 'bg-primary/20 text-primary'
                        : 'bg-destructive/20 text-destructive'
                    }`}
                  >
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
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Platform Growth */}
          <Card className="lg:col-span-2 p-6 border border-border bg-card">
            <h3 className="font-semibold text-foreground mb-6">Platform Growth</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={platformData}>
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
                <Line
                  type="monotone"
                  dataKey="users"
                  stroke="var(--primary)"
                  strokeWidth={2}
                  dot={{ fill: 'var(--primary)', r: 4 }}
                />
                <Line
                  type="monotone"
                  dataKey="donations"
                  stroke="var(--secondary)"
                  strokeWidth={2}
                  dot={{ fill: 'var(--secondary)', r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          {/* User Distribution */}
          <Card className="p-6 border border-border bg-card">
            <h3 className="font-semibold text-foreground mb-6">User Types</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={userTypeData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  <Cell fill="var(--primary)" />
                  <Cell fill="var(--secondary)" />
                  <Cell fill="var(--accent)" />
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--card)',
                    border: '1px solid var(--border)',
                    borderRadius: '8px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Recent Users */}
        <Card className="p-6 border border-border bg-card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-semibold text-foreground">Recent Users</h3>
            <Button variant="outline" className="border-border hover:bg-muted">
              View All
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                    Name
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                    Type
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                    Joined
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {recentUsers.map((user, idx) => (
                  <tr
                    key={user.id}
                    className={`border-b border-border hover:bg-muted/30 transition-colors ${
                      idx === recentUsers.length - 1 ? 'border-b-0' : ''
                    }`}
                  >
                    <td className="px-6 py-4">
                      <p className="font-medium text-foreground">{user.name}</p>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-muted-foreground">
                        {user.type}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm text-foreground">{user.joined}</p>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-semibold capitalize ${getStatusColor(
                          user.status
                        )}`}
                      >
                        {user.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button className="text-muted-foreground hover:text-foreground transition-colors">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="p-6 border border-border bg-card">
            <h3 className="font-semibold text-foreground mb-4">System Health</h3>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Database</p>
                <div className="w-full bg-muted rounded h-2">
                  <div className="w-3/4 h-2 rounded bg-primary" />
                </div>
                <p className="text-xs text-muted-foreground mt-1">75% Used</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">Storage</p>
                <div className="w-full bg-muted rounded h-2">
                  <div className="w-1/2 h-2 rounded bg-secondary" />
                </div>
                <p className="text-xs text-muted-foreground mt-1">50% Used</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">API Requests</p>
                <div className="w-full bg-muted rounded h-2">
                  <div className="w-4/5 h-2 rounded bg-accent" />
                </div>
                <p className="text-xs text-muted-foreground mt-1">80% Used</p>
              </div>
            </div>
          </Card>
          <Card className="p-6 border border-border bg-card">
            <h3 className="font-semibold text-foreground mb-4">Quick Links</h3>
            <div className="space-y-2">
              <Button variant="outline" className="w-full justify-start border-border hover:bg-muted">
                Manage Users
              </Button>
              <Button variant="outline" className="w-full justify-start border-border hover:bg-muted">
                View Reports
              </Button>
              <Button variant="outline" className="w-full justify-start border-border hover:bg-muted">
                System Settings
              </Button>
              <Button variant="outline" className="w-full justify-start border-border hover:bg-muted">
                Export Data
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
