'use client'

import { DashboardLayout } from '@/components/dashboard-layout'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { MapPin, Clock, Users, Search, Calendar as CalendarIcon } from 'lucide-react'
import { useState } from 'react'

export default function VolunteerTasksPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('all')

  const tasks = [
    {
      id: 1,
      type: 'Food Collection',
      organization: 'Community Food Bank',
      location: '2.3 km away',
      date: '2025-05-13',
      time: '10:00 AM - 12:00 PM',
      duration: '2 hours',
      volunteers: 3,
      maxVolunteers: 5,
      difficulty: 'Easy',
      description: 'Help collect fresh produce from local farmers',
      status: 'open',
    },
    {
      id: 2,
      type: 'Food Distribution',
      organization: 'Hope Shelter',
      location: '1.8 km away',
      date: '2025-05-13',
      time: '2:00 PM - 4:00 PM',
      duration: '2 hours',
      volunteers: 4,
      maxVolunteers: 5,
      difficulty: 'Easy',
      description: 'Distribute meals to shelter residents',
      status: 'open',
    },
    {
      id: 3,
      type: 'Delivery & Setup',
      organization: 'City Lunch Program',
      location: '3.1 km away',
      date: '2025-05-14',
      time: '9:00 AM - 11:00 AM',
      duration: '2 hours',
      volunteers: 5,
      maxVolunteers: 5,
      difficulty: 'Medium',
      description: 'Deliver meals and set up for community lunch',
      status: 'full',
    },
    {
      id: 4,
      type: 'Food Preparation',
      organization: 'Community Kitchen',
      location: '2.1 km away',
      date: '2025-05-14',
      time: '1:00 PM - 5:00 PM',
      duration: '4 hours',
      volunteers: 2,
      maxVolunteers: 6,
      difficulty: 'Medium',
      description: 'Help prepare meals in the community kitchen',
      status: 'open',
    },
    {
      id: 5,
      type: 'Inventory Management',
      organization: 'Food Storage Warehouse',
      location: '4.2 km away',
      date: '2025-05-15',
      time: '10:00 AM - 3:00 PM',
      duration: '5 hours',
      volunteers: 1,
      maxVolunteers: 3,
      difficulty: 'Easy',
      description: 'Organize and catalog food inventory',
      status: 'open',
    },
    {
      id: 6,
      type: 'Community Outreach',
      organization: 'Senior Care Center',
      location: '5.1 km away',
      date: '2025-05-15',
      time: '11:00 AM - 1:00 PM',
      duration: '2 hours',
      volunteers: 3,
      maxVolunteers: 4,
      difficulty: 'Hard',
      description: 'Deliver meals and provide companionship to seniors',
      status: 'open',
    },
  ]

  const taskTypes = ['all', 'Food Collection', 'Food Distribution', 'Delivery & Setup', 'Food Preparation', 'Inventory Management', 'Community Outreach']

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.organization.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = filterType === 'all' || task.type === filterType
    return matchesSearch && matchesType
  })

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy':
        return 'bg-primary/10 text-primary'
      case 'Medium':
        return 'bg-accent/10 text-accent'
      case 'Hard':
        return 'bg-destructive/10 text-destructive'
      default:
        return 'bg-muted text-muted-foreground'
    }
  }

  return (
    <DashboardLayout userRole="volunteer" userName="Sarah Martinez">
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">Volunteer Tasks</h1>
          <p className="text-muted-foreground mt-2">
            Find volunteer opportunities that match your interests
          </p>
        </div>

        {/* Filters */}
        <Card className="p-6 border border-border bg-card">
          <div className="flex flex-col md:flex-row gap-4 items-end">
            <div className="flex-1">
              <label className="text-sm font-medium text-foreground block mb-2">
                Search
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search tasks or organizations..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-muted/50 border-border focus:border-primary"
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-foreground block mb-2">
                Task Type
              </label>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="px-4 py-2 rounded-lg border border-border bg-muted/50 text-foreground focus:border-primary outline-none"
              >
                {taskTypes.map((type) => (
                  <option key={type} value={type}>
                    {type === 'all' ? 'All Types' : type}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-foreground block mb-2">
                Date
              </label>
              <select className="px-4 py-2 rounded-lg border border-border bg-muted/50 text-foreground focus:border-primary outline-none">
                <option>Upcoming</option>
                <option>This Week</option>
                <option>Next Week</option>
              </select>
            </div>
          </div>
        </Card>

        {/* Tasks Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {filteredTasks.map((task) => (
            <Card
              key={task.id}
              className="border border-border bg-card hover:shadow-lg transition-all duration-300 overflow-hidden group"
            >
              <div className="p-6">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground text-lg mb-1">
                      {task.type}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {task.organization}
                    </p>
                  </div>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-semibold whitespace-nowrap ml-2 ${getDifficultyColor(
                      task.difficulty
                    )}`}
                  >
                    {task.difficulty}
                  </span>
                </div>

                {/* Description */}
                <p className="text-sm text-muted-foreground mb-4">
                  {task.description}
                </p>

                {/* Details Grid */}
                <div className="grid grid-cols-2 gap-3 mb-6 pb-6 border-b border-border/50">
                  <div className="flex items-center gap-2 text-sm text-foreground">
                    <MapPin className="w-4 h-4 text-primary flex-shrink-0" />
                    <span className="truncate">{task.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-foreground">
                    <CalendarIcon className="w-4 h-4 text-secondary flex-shrink-0" />
                    <span>{task.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-foreground">
                    <Clock className="w-4 h-4 text-accent flex-shrink-0" />
                    <span>{task.time}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-foreground">
                    <Users className="w-4 h-4 text-primary flex-shrink-0" />
                    <span>
                      {task.volunteers}/{task.maxVolunteers} volunteers
                    </span>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-xs text-muted-foreground">
                      Spots available
                    </p>
                    <p className="text-sm font-medium text-foreground">
                      {task.maxVolunteers - task.volunteers} of{' '}
                      {task.maxVolunteers}
                    </p>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className="h-2 rounded-full bg-gradient-to-r from-primary to-secondary"
                      style={{
                        width: `${(task.volunteers / task.maxVolunteers) * 100}%`,
                      }}
                    />
                  </div>
                </div>

                {/* Action */}
                <Button
                  className={`w-full ${
                    task.status === 'open'
                      ? 'bg-gradient-to-r from-primary to-secondary hover:shadow-lg'
                      : 'bg-muted text-muted-foreground cursor-not-allowed'
                  }`}
                  disabled={task.status === 'full'}
                >
                  {task.status === 'open' ? 'Sign Up' : 'Fully Booked'}
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {filteredTasks.length === 0 && (
          <Card className="p-12 border border-border bg-card text-center">
            <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-semibold text-foreground mb-2">No tasks found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search filters or check back later
            </p>
          </Card>
        )}
      </div>
    </DashboardLayout>
  )
}
