'use client'

import { DashboardLayout } from '@/components/dashboard-layout'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Plus, Search, Calendar, Clock } from 'lucide-react'
import { useState } from 'react'

export default function DonorDonationsPage() {
  const [searchTerm, setSearchTerm] = useState('')

  const donations = [
    {
      id: 1,
      type: 'Fresh Vegetables',
      quantity: '50 kg',
      category: 'Produce',
      recipient: 'Community Food Bank',
      status: 'delivered',
      date: '2025-05-12',
      time: '14:30',
    },
    {
      id: 2,
      type: 'Bakery Items',
      quantity: '30 units',
      category: 'Bakery',
      recipient: 'Hope Shelter',
      status: 'in-transit',
      date: '2025-05-11',
      time: '09:15',
    },
    {
      id: 3,
      type: 'Cooked Meals',
      quantity: '100 portions',
      category: 'Prepared',
      recipient: 'Community Lunch Program',
      status: 'pending',
      date: '2025-05-10',
      time: '16:45',
    },
    {
      id: 4,
      type: 'Dairy Products',
      quantity: '20 units',
      category: 'Dairy',
      recipient: 'Children\'s Home',
      status: 'delivered',
      date: '2025-05-09',
      time: '11:20',
    },
    {
      id: 5,
      type: 'Frozen Foods',
      quantity: '60 kg',
      category: 'Frozen',
      recipient: 'Community Food Bank',
      status: 'delivered',
      date: '2025-05-08',
      time: '08:00',
    },
    {
      id: 6,
      type: 'Fresh Fruits',
      quantity: '35 kg',
      category: 'Produce',
      recipient: 'Senior Care Center',
      status: 'delivered',
      date: '2025-05-07',
      time: '13:30',
    },
  ]

  const filteredDonations = donations.filter((d) =>
    d.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
    d.recipient.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered':
        return 'text-primary bg-primary/10'
      case 'in-transit':
        return 'text-accent bg-accent/10'
      case 'pending':
        return 'text-muted-foreground bg-muted/50'
      default:
        return 'text-muted-foreground'
    }
  }

  return (
    <DashboardLayout userRole="donor" userName="Alex Johnson">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">My Donations</h1>
            <p className="text-muted-foreground mt-2">Track all your food donations</p>
          </div>
          <Button className="bg-gradient-to-r from-primary to-secondary hover:shadow-lg gap-2 w-full md:w-auto">
            <Plus className="w-5 h-5" />
            New Donation
          </Button>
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
                  placeholder="Search donations..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-muted/50 border-border focus:border-primary"
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-foreground block mb-2">
                Status
              </label>
              <select className="px-4 py-2 rounded-lg border border-border bg-muted/50 text-foreground focus:border-primary outline-none">
                <option>All Status</option>
                <option>Pending</option>
                <option>In Transit</option>
                <option>Delivered</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-foreground block mb-2">
                Date
              </label>
              <select className="px-4 py-2 rounded-lg border border-border bg-muted/50 text-foreground focus:border-primary outline-none">
                <option>Last 30 days</option>
                <option>Last 90 days</option>
                <option>Last Year</option>
                <option>All Time</option>
              </select>
            </div>
          </div>
        </Card>

        {/* Donations Table */}
        <Card className="border border-border bg-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                    Item
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                    Quantity
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                    Recipient
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                    Date & Time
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
                {filteredDonations.map((donation, idx) => (
                  <tr
                    key={donation.id}
                    className={`border-b border-border hover:bg-muted/30 transition-colors ${
                      idx === filteredDonations.length - 1 ? 'border-b-0' : ''
                    }`}
                  >
                    <td className="px-6 py-4">
                      <p className="font-medium text-foreground">{donation.type}</p>
                      <p className="text-xs text-muted-foreground mt-1">{donation.category}</p>
                    </td>
                    <td className="px-6 py-4 text-foreground">{donation.quantity}</td>
                    <td className="px-6 py-4">
                      <p className="text-sm text-foreground">{donation.recipient}</p>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Calendar className="w-4 h-4" />
                          {donation.date}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Clock className="w-4 h-4" />
                          {donation.time}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-semibold capitalize ${getStatusColor(
                          donation.status
                        )}`}
                      >
                        {donation.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button className="text-primary hover:text-primary/80 transition-colors text-sm font-medium">
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Summary */}
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="p-6 border border-border bg-card">
            <p className="text-sm text-muted-foreground mb-2">Total Donations</p>
            <p className="text-3xl font-bold text-foreground">143</p>
            <p className="text-xs text-primary mt-2">+12 this month</p>
          </Card>
          <Card className="p-6 border border-border bg-card">
            <p className="text-sm text-muted-foreground mb-2">Total Quantity</p>
            <p className="text-3xl font-bold text-foreground">5.2T</p>
            <p className="text-xs text-primary mt-2">+420kg this month</p>
          </Card>
          <Card className="p-6 border border-border bg-card">
            <p className="text-sm text-muted-foreground mb-2">People Helped</p>
            <p className="text-3xl font-bold text-foreground">1,240</p>
            <p className="text-xs text-primary mt-2">+180 this month</p>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
