'use client'

import { DashboardLayout } from '@/components/dashboard-layout'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Plus, X } from 'lucide-react'
import { useState } from 'react'

export default function DonorDonatePage() {
  const [items, setItems] = useState([{ type: '', quantity: '', category: '' }])
  const [notes, setNotes] = useState('')

  const categories = [
    'Produce',
    'Dairy',
    'Bakery',
    'Prepared Meals',
    'Frozen Foods',
    'Beverages',
    'Snacks',
    'Other',
  ]

  const addItem = () => {
    setItems([...items, { type: '', quantity: '', category: '' }])
  }

  const removeItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index))
  }

  return (
    <DashboardLayout userRole="donor" userName="Alex Johnson">
      <div className="space-y-8 max-w-3xl">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">New Donation</h1>
          <p className="text-muted-foreground mt-2">
            List the food items you&apos;d like to donate
          </p>
        </div>

        {/* Main Form */}
        <Card className="p-8 border border-border bg-card">
          <form className="space-y-8">
            {/* Food Items */}
            <div>
              <label className="text-lg font-semibold text-foreground block mb-6">
                Food Items
              </label>
              <div className="space-y-4">
                {items.map((item, index) => (
                  <div
                    key={index}
                    className="p-4 rounded-lg border border-border bg-muted/30"
                  >
                    <div className="grid md:grid-cols-4 gap-4 mb-4">
                      <div>
                        <label className="text-sm text-foreground block mb-2">
                          Item Type
                        </label>
                        <Input
                          type="text"
                          placeholder="e.g., Fresh Vegetables"
                          className="bg-card border-border focus:border-primary"
                        />
                      </div>
                      <div>
                        <label className="text-sm text-foreground block mb-2">
                          Quantity
                        </label>
                        <Input
                          type="text"
                          placeholder="e.g., 50 kg"
                          className="bg-card border-border focus:border-primary"
                        />
                      </div>
                      <div>
                        <label className="text-sm text-foreground block mb-2">
                          Category
                        </label>
                        <select className="w-full px-3 py-2 rounded-lg border border-border bg-card text-foreground focus:border-primary outline-none">
                          <option>Select category</option>
                          {categories.map((cat) => (
                            <option key={cat} value={cat}>
                              {cat}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="flex items-end">
                        {items.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeItem(index)}
                            className="w-full p-2 rounded-lg border border-border hover:bg-destructive/10 transition-colors flex items-center justify-center gap-2 text-destructive"
                          >
                            <X className="w-4 h-4" />
                            Remove
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={addItem}
                className="mt-4 flex items-center gap-2 px-4 py-2 rounded-lg border border-border text-primary hover:bg-primary/5 transition-colors text-sm font-medium"
              >
                <Plus className="w-4 h-4" />
                Add Another Item
              </button>
            </div>

            {/* Pickup Details */}
            <div>
              <label className="text-lg font-semibold text-foreground block mb-6">
                Pickup Details
              </label>
              <div className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-foreground block mb-2">
                      Preferred Pickup Date
                    </label>
                    <Input
                      type="date"
                      className="w-full bg-card border-border focus:border-primary"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-foreground block mb-2">
                      Pickup Time Window
                    </label>
                    <select className="w-full px-3 py-2 rounded-lg border border-border bg-card text-foreground focus:border-primary outline-none">
                      <option>8:00 AM - 10:00 AM</option>
                      <option>10:00 AM - 12:00 PM</option>
                      <option>12:00 PM - 2:00 PM</option>
                      <option>2:00 PM - 4:00 PM</option>
                      <option>4:00 PM - 6:00 PM</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="text-sm text-foreground block mb-2">
                    Pickup Location
                  </label>
                  <Input
                    type="text"
                    placeholder="Enter your address or business location"
                    className="w-full bg-card border-border focus:border-primary"
                  />
                </div>
              </div>
            </div>

            {/* Additional Notes */}
            <div>
              <label className="text-sm font-semibold text-foreground block mb-2">
                Additional Notes (Optional)
              </label>
              <textarea
                placeholder="E.g., Items are refrigerated, fragile, vegetarian, etc."
                rows={4}
                className="w-full px-3 py-2 rounded-lg border border-border bg-card text-foreground placeholder-muted-foreground focus:border-primary outline-none resize-none"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            {/* Contact Info */}
            <div>
              <label className="text-lg font-semibold text-foreground block mb-6">
                Contact Information
              </label>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-foreground block mb-2">
                    Phone Number
                  </label>
                  <Input
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    className="w-full bg-card border-border focus:border-primary"
                  />
                </div>
                <div>
                  <label className="text-sm text-foreground block mb-2">
                    Email Address
                  </label>
                  <Input
                    type="email"
                    placeholder="you@example.com"
                    className="w-full bg-card border-border focus:border-primary"
                  />
                </div>
              </div>
            </div>

            {/* Terms */}
            <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
              <label className="flex items-start gap-3 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-border mt-1" />
                <span className="text-sm text-foreground">
                  I confirm that all items are safe for consumption and stored
                  properly. I agree to FoodBridge&apos;s donation guidelines.
                </span>
              </label>
            </div>

            {/* Actions */}
            <div className="flex gap-4 pt-4">
              <Button className="flex-1 bg-gradient-to-r from-primary to-secondary hover:shadow-lg transition-all">
                Submit Donation
              </Button>
              <Button
                variant="outline"
                className="flex-1 border-border hover:bg-muted"
              >
                Save as Draft
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </DashboardLayout>
  )
}
