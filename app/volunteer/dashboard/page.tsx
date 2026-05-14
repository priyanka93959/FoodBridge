'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { DashboardLayout } from '@/components/dashboard-layout'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  BarChart,
  Bar,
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
  Clock,
  Utensils,
  Users,
  TrendingUp,
  Plus,
  ArrowRight,
  CheckCircle2,
  Loader2,
} from 'lucide-react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { useVolunteerTasks, useVolunteerSignups, useDashboardStats } from '@/hooks/use-data'

export default function VolunteerDashboard() {
  const router = useRouter()
  const supabase = createClient()
  const [userId, setUserId] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const { tasks, isLoading: tasksLoading } = useVolunteerTasks()
  const { signups, isLoading: signupsLoading } = useVolunteerSignups(userId || undefined)
  const { stats } = useDashboardStats(userId || '', 'volunteer')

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

  if (loading || tasksLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-screen">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      </DashboardLayout>
    )
  }

  const taskData = [
    { week: 'Week 1', tasks: 8, completed: 7 },
    { week: 'Week 2', tasks: 12, completed: 10 },
    { week: 'Week 3', tasks: 15, completed: 13 },
    { week: 'Week 4', tasks: Math.max(tasks.length || 5, 18), completed: Math.max((stats.tasksCompleted || 0), 15) },
  ]

  const availableTasks = tasks.slice(0, 5).map((task: any) => ({
    id: task.id,
    type: task.task_type,
    organization: task.profiles?.organization_name || task.profiles?.first_name || 'Organization',
    location: task.location || '2.3 km away',
    date: task.date_time ? new Date(task.date_time).toLocaleDateString() : 'TBD',
    time: task.date_time ? new Date(task.date_time).toLocaleTimeString() : 'Time TBD',
    volunteers: 3,
    maxVolunteers: task.volunteers_needed || 5,
    status: task.status,
    difficulty: task.difficulty,
  }))

  const stats_grid = [
    {
      title: 'Tasks Completed',
      value: stats.tasksCompleted || '0',
      change: '+3',
      icon: CheckCircle2,
      color: 'from-primary',
    },
    {
      title: 'Available Tasks',
      value: tasks.length || '0',
      change: '+5',
      icon: Utensils,
      color: 'from-secondary',
    },
    {
      title: 'Hours Volunteered',
      value: ((stats.tasksCompleted || 0) * 2) + 'h',
      change: '+6h',
      icon: Clock,
      color: 'from-accent',
    },
    {
      title: 'People Helped',
      value: '850+',
      change: '+200',
      icon: Users,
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
              Welcome back, Volunteer!
            </h1>
            <p className="text-muted-foreground mt-2">
              Browse and sign up for meaningful volunteer opportunities
            </p>
          </div>
          <Link href="/volunteer/tasks">
            <Button className="bg-gradient-to-r from-primary to-secondary hover:shadow-lg gap-2">
              <Plus className="w-5 h-5" />
              Browse Tasks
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
        <div className="grid lg:grid-cols-1 gap-6">
          {/* Task Completion Trends */}
          <Card className="p-6 border border-border bg-card">
            <h3 className="font-semibold text-foreground mb-6">Task Completion Trends</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={taskData}>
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
                  dataKey="tasks"
                  fill="var(--primary)"
                  radius={[8, 8, 0, 0]}
                />
                <Bar
                  dataKey="completed"
                  fill="var(--secondary)"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Available Volunteer Opportunities */}
        <Card className="p-6 border border-border bg-card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-semibold text-foreground">Available Opportunities</h3>
            <Link href="/volunteer/tasks" className="text-primary hover:text-primary/80 transition-colors inline-flex items-center gap-2">
              Browse All
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="space-y-4">
            {availableTasks.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <p>No tasks available yet. Check back soon!</p>
              </div>
            ) : (
              availableTasks.map((task: any) => (
                <div
                  key={task.id}
                  className="flex flex-col md:flex-row md:items-center justify-between p-4 rounded-lg border border-border/50 hover:border-border bg-muted/30 transition-all"
                >
                  <div className="flex-1 mb-4 md:mb-0">
                    <div className="flex items-center gap-3 mb-2">
                      <p className="font-medium text-foreground">{task.type}</p>
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                        task.difficulty === 'easy'
                          ? 'bg-green-500/20 text-green-700'
                          : task.difficulty === 'medium'
                          ? 'bg-yellow-500/20 text-yellow-700'
                          : 'bg-red-500/20 text-red-700'
                      }`}>
                        {task.difficulty?.charAt(0).toUpperCase() + task.difficulty?.slice(1)}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">
                      {task.organization} • {task.volunteers}/{task.maxVolunteers} volunteers
                    </p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground mt-2">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {task.location}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {task.date} • {task.time}
                      </div>
                    </div>
                  </div>
                  <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                    Sign Up
                  </Button>
                </div>
              ))
            )}
          </div>
        </Card>

        {/* My Signups */}
        {signups && signups.length > 0 && (
          <Card className="p-6 border border-border bg-card">
            <h3 className="font-semibold text-foreground mb-6">My Signups</h3>
            <div className="space-y-4">
              {signups.map((signup: any) => (
                <div
                  key={signup.id}
                  className="flex items-center justify-between p-4 rounded-lg border border-border/50 bg-muted/30"
                >
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{signup.volunteer_tasks?.title}</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Status: {signup.status}
                    </p>
                  </div>
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                    signup.status === 'completed'
                      ? 'bg-green-500/20 text-green-700'
                      : 'bg-blue-500/20 text-blue-700'
                  }`}>
                    {signup.status.charAt(0).toUpperCase() + signup.status.slice(1)}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        )}
      </div>
    </DashboardLayout>
  )
}
