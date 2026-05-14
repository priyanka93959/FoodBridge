'use client'

import { DashboardLayout } from '@/components/dashboard-layout'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { MapPin, Clock, Utensils, Search } from 'lucide-react'
import { useState } from 'react'
import { Input } from '@/components/ui/input'

export default function NGOFoodRequestsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterCategory, setFilterCategory] = useState('all')

  const foodItems = [
    {
      id: 1,
      type: 'Fresh Vegetables',
      donor: 'Fresh Market Co.',
      quantity: '50 kg',
      category: 'Produce',
      location: '2.3 km away',
      distance: '2.3',
      timeAdded: '2 hours ago',
      expiryDate: '2025-05-14',
      status: 'available',
    },
    {
      id: 2,
      type: 'Bread & Pastries',
      donor: 'Sunshine Bakery',
      quantity: '30 units',
      category: 'Bakery',
      location: '1.8 km away',
      distance: '1.8',
      timeAdded: '4 hours ago',
      expiryDate: '2025-05-13',
      status: 'claimed',
    },
    {
      id: 3,
      type: 'Prepared Meals',
      donor: 'City Restaurant',
      quantity: '60 portions',
      category: 'Prepared',
      location: '3.1 km away',
      distance: '3.1',
      timeAdded: '1 hour ago',
      expiryDate: '2025-05-12',
      status: 'available',
    },
    {
      id: 4,
      type: 'Dairy Products',
      donor: 'Dairy Farm Co.',
      quantity: '20 units',
      category: 'Dairy',
      location: '4.2 km away',
      distance: '4.2',
      timeAdded: '30 mins ago',
      expiryDate: '2025-05-15',
      status: 'available',
    },
    {
      id: 5,
      type: 'Frozen Foods',
      donor: 'SuperMart Wholesale',
      quantity: '60 kg',
      category: 'Frozen',
      location: '2.8 km away',
      distance: '2.8',
      timeAdded: '6 hours ago',
      expiryDate: '2025-05-20',
      status: 'available',
    },
    {
      id: 6,
      type: 'Fresh Fruits',
      donor: 'Orchard & Farm',
      quantity: '35 kg',
      category: 'Produce',
      location: '5.1 km away',
      distance: '5.1',
      timeAdded: '3 hours ago',
      expiryDate: '2025-05-14',
      status: 'available',
    },
  ]

  const categories = ['all', 'Produce', 'Dairy', 'Bakery', 'Prepared', 'Frozen']

  const filteredItems = foodItems.filter((item) => {
    const matchesSearch =
      item.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.donor.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = filterCategory === 'all' || item.category === filterCategory
    return matchesSearch && matchesCategory
  })

  const sortedItems = [...filteredItems].sort(
    (a, b) => parseFloat(a.distance) - parseFloat(b.distance)
  )

  return (
    <DashboardLayout userRole="ngo" userName="Community Food Bank">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Available Food</h1>
            <p className="text-muted-foreground mt-2">
              Browse and claim food from nearby donors
            </p>
          </div>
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
                  placeholder="Search food items or donors..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-muted/50 border-border focus:border-primary"
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-foreground block mb-2">
                Category
              </label>
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="px-4 py-2 rounded-lg border border-border bg-muted/50 text-foreground focus:border-primary outline-none"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat === 'all' ? 'All Categories' : cat}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-foreground block mb-2">
                Sort
              </label>
              <select className="px-4 py-2 rounded-lg border border-border bg-muted/50 text-foreground focus:border-primary outline-none">
                <option>Nearest First</option>
                <option>Newest First</option>
                <option>Expiring Soon</option>
              </select>
            </div>
          </div>
        </Card>

        {/* Grid View */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedItems.map((item) => (
            <Card
              key={item.id}
              className="border border-border bg-card hover:shadow-lg transition-all duration-300 overflow-hidden group cursor-pointer"
            >
              <div className="p-6">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-semibold text-foreground text-lg">
                      {item.type}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      {item.donor}
                    </p>
                  </div>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      item.status === 'available'
                        ? 'bg-primary/20 text-primary'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {item.status === 'available' ? 'Available' : 'Claimed'}
                  </span>
                </div>

                {/* Details */}
                <div className="space-y-3 mb-6 pb-6 border-b border-border/50">
                  <div className="flex items-center gap-2 text-sm text-foreground">
                    <Utensils className="w-4 h-4 text-primary" />
                    <span>{item.quantity}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-foreground">
                    <MapPin className="w-4 h-4 text-secondary" />
                    <span>{item.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-foreground">
                    <Clock className="w-4 h-4 text-accent" />
                    <span>Added {item.timeAdded}</span>
                  </div>
                </div>

                {/* Expiry */}
                <div className="mb-6">
                  <p className="text-xs text-muted-foreground mb-1">Expiry Date</p>
                  <p className="font-medium text-foreground">{item.expiryDate}</p>
                </div>

                {/* Action */}
                <Button
                  className={`w-full ${
                    item.status === 'available'
                      ? 'bg-gradient-to-r from-primary to-secondary hover:shadow-lg'
                      : 'bg-muted text-muted-foreground cursor-not-allowed'
                  }`}
                  disabled={item.status === 'claimed'}
                >
                  {item.status === 'available' ? 'Claim & Schedule' : 'Already Claimed'}
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {sortedItems.length === 0 && (
          <Card className="p-12 border border-border bg-card text-center">
            <Utensils className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-semibold text-foreground mb-2">No items found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search filters or check back later
            </p>
          </Card>
        )}
      </div>
    </DashboardLayout>
  )
}
