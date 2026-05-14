import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import {
  Heart,
  MapPin,
  Users,
  TrendingUp,
} from 'lucide-react'

export default function DiscoverPage() {
  const organizations = [
    {
      id: 1,
      name: 'Community Food Bank',
      type: 'Food Bank',
      description: 'Serving 500+ families with nutritious meals',
      location: 'Downtown',
      volunteers: 42,
      mealsDistributed: '50K+',
      verified: true,
    },
    {
      id: 2,
      name: 'Hope Shelter',
      type: 'Homeless Shelter',
      description: 'Providing shelter and meals to those in need',
      location: 'East Side',
      volunteers: 28,
      mealsDistributed: '30K+',
      verified: true,
    },
    {
      id: 3,
      name: 'Kids Lunch Program',
      type: 'Youth Program',
      description: 'Ensuring kids in low-income areas get nutritious meals',
      location: 'Various Schools',
      volunteers: 15,
      mealsDistributed: '80K+',
      verified: true,
    },
    {
      id: 4,
      name: 'Senior Care Meals',
      type: 'Senior Services',
      description: 'Delivering meals to elderly and homebound seniors',
      location: 'Central',
      volunteers: 32,
      mealsDistributed: '25K+',
      verified: true,
    },
    {
      id: 5,
      name: 'Family Support Center',
      type: 'Community Service',
      description: 'Supporting families transitioning out of homelessness',
      location: 'West Side',
      volunteers: 20,
      mealsDistributed: '15K+',
      verified: true,
    },
    {
      id: 6,
      name: 'Community Garden Project',
      type: 'Food Production',
      description: 'Growing fresh produce for local communities',
      location: 'Multiple Sites',
      volunteers: 35,
      mealsDistributed: '20K+',
      verified: true,
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-muted/30">
      {/* Navigation */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
        <nav className="max-w-7xl mx-auto px-4 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <Heart className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
              FoodBridge
            </span>
          </Link>
          <div className="flex items-center gap-4">
            <Link
              href="/auth/login"
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              Login
            </Link>
            <Link href="/auth/signup">
              <Button className="bg-gradient-to-r from-primary to-secondary hover:shadow-lg">
                Get Started
              </Button>
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 py-20">
        <div className="text-center space-y-4 mb-12">
          <h1 className="text-5xl lg:text-6xl font-bold text-foreground leading-tight">
            Discover <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Organizations</span> Making a Difference
          </h1>
          <p className="text-xl text-muted-foreground">
            Browse verified NGOs and community organizations that are fighting hunger
          </p>
        </div>
      </section>

      {/* Organizations Grid */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {organizations.map((org) => (
            <Card
              key={org.id}
              className="border border-border bg-card hover:shadow-lg transition-all duration-300 overflow-hidden group"
            >
              <div className="p-6">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-semibold text-foreground text-lg">
                      {org.name}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">{org.type}</p>
                  </div>
                  {org.verified && (
                    <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                      <svg
                        className="w-4 h-4 text-primary-foreground"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={3}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                  )}
                </div>

                {/* Description */}
                <p className="text-sm text-muted-foreground mb-4">
                  {org.description}
                </p>

                {/* Details */}
                <div className="space-y-3 mb-6 pb-6 border-b border-border/50">
                  <div className="flex items-center gap-2 text-sm text-foreground">
                    <MapPin className="w-4 h-4 text-primary flex-shrink-0" />
                    <span>{org.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-foreground">
                    <Users className="w-4 h-4 text-secondary flex-shrink-0" />
                    <span>{org.volunteers} Active Volunteers</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-foreground">
                    <TrendingUp className="w-4 h-4 text-accent flex-shrink-0" />
                    <span>{org.mealsDistributed} Meals Distributed</span>
                  </div>
                </div>

                {/* Action */}
                <Link href="/auth/signup">
                  <Button className="w-full bg-gradient-to-r from-primary to-secondary hover:shadow-lg">
                    Support This Organization
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 py-20">
        <div className="bg-card border border-border rounded-2xl p-12">
          <h2 className="text-2xl font-bold text-foreground text-center mb-12">
            Our Network by the Numbers
          </h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { number: '156', label: 'Partner Organizations' },
              { number: '5K+', label: 'Active Volunteers' },
              { number: '1.2M+', label: 'Meals Distributed' },
              { number: '50K+', label: 'Lives Impacted' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  {stat.number}
                </p>
                <p className="text-muted-foreground mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join Section */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 py-20">
        <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl p-12 border border-border">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Ready to Make an Impact?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Join thousands of donors, volunteers, and organizations creating real change
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/auth/signup">
                <Button className="bg-gradient-to-r from-primary to-secondary hover:shadow-lg text-lg h-12">
                  Start Today
                </Button>
              </Link>
              <Link href="/">
                <Button
                  variant="outline"
                  className="border-border hover:bg-muted text-lg h-12"
                >
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 mt-20">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-12 text-center text-sm text-muted-foreground">
          <p>© 2025 FoodBridge. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
