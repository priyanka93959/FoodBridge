import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import {
  Heart,
  Globe,
  Users,
  Target,
  TrendingUp,
  Award,
} from 'lucide-react'

export default function AboutPage() {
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
          <Link href="/">
            <Button variant="outline" className="border-border hover:bg-muted">
              Back Home
            </Button>
          </Link>
        </nav>
      </header>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 py-20">
        <div className="text-center space-y-4 mb-12">
          <h1 className="text-5xl lg:text-6xl font-bold text-foreground leading-tight">
            About <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">FoodBridge</span>
          </h1>
          <p className="text-xl text-muted-foreground">
            Transforming food waste into hope and creating community connections
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-4">Our Mission</h2>
              <p className="text-lg text-muted-foreground">
                To bridge the gap between food surplus and food scarcity by connecting
                restaurants, businesses, and individuals with food to give with
                organizations and communities in need.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Our Vision</h3>
              <p className="text-muted-foreground">
                A world where nutritious food reaches every table, reducing waste,
                fighting hunger, and building stronger, more compassionate communities.
              </p>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl blur-3xl" />
            <Card className="relative p-8 border border-border bg-card backdrop-blur-sm">
              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 rounded-lg bg-muted/50 border border-border/50">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center flex-shrink-0">
                    <Heart className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Compassionate</p>
                    <p className="text-xs text-muted-foreground">Driven by empathy for our communities</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 rounded-lg bg-muted/50 border border-border/50">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-secondary to-secondary/60 flex items-center justify-center flex-shrink-0">
                    <Globe className="w-6 h-6 text-secondary-foreground" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Sustainable</p>
                    <p className="text-xs text-muted-foreground">Reducing food waste and environmental impact</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 rounded-lg bg-muted/50 border border-border/50">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-accent to-accent/60 flex items-center justify-center flex-shrink-0">
                    <Users className="w-6 h-6 text-accent-foreground" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Connected</p>
                    <p className="text-xs text-muted-foreground">Building bridges across communities</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 py-20">
        <h2 className="text-3xl font-bold text-foreground mb-12 text-center">Our Core Values</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: Target,
              title: 'Impact',
              description: 'Every action counts. We measure success by lives improved and food saved.',
            },
            {
              icon: Users,
              title: 'Community',
              description: 'Together we are stronger. We believe in collective action and shared responsibility.',
            },
            {
              icon: Globe,
              title: 'Sustainability',
              description: 'Protecting our planet for future generations through waste reduction.',
            },
            {
              icon: Award,
              title: 'Excellence',
              description: 'We strive for the highest standards in every donation and interaction.',
            },
            {
              icon: Heart,
              title: 'Equity',
              description: 'Everyone deserves access to nutritious food regardless of circumstance.',
            },
            {
              icon: TrendingUp,
              title: 'Growth',
              description: 'Continuously innovating to expand our reach and improve our platform.',
            },
          ].map((value, i) => {
            const Icon = value.icon
            return (
              <Card
                key={i}
                className="p-6 border border-border bg-card hover:shadow-lg transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-secondary opacity-80 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </Card>
            )
          })}
        </div>
      </section>

      {/* Impact Section */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 py-20">
        <div className="bg-card border border-border rounded-2xl p-12 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-12">Our Impact</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { number: '50K+', label: 'Active Users' },
              { number: '1.2M+', label: 'Meals Distributed' },
              { number: '5K+', label: 'Partners' },
              { number: '2.4T', label: 'CO2 Saved' },
            ].map((stat, i) => (
              <div key={i}>
                <p className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  {stat.number}
                </p>
                <p className="text-muted-foreground mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 py-20">
        <h2 className="text-3xl font-bold text-foreground mb-12 text-center">
          Driven by Purpose
        </h2>
        <p className="text-center text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
          Our team is composed of passionate individuals from diverse backgrounds united
          by a common goal: to fight hunger and reduce food waste in our communities.
        </p>
        <div className="grid md:grid-cols-2 gap-8">
          {[
            {
              name: 'Alex Chen',
              role: 'Co-Founder & CEO',
              description:
                'Tech entrepreneur with 10+ years of experience in social impact startups.',
            },
            {
              name: 'Maria Rodriguez',
              role: 'Co-Founder & Operations Lead',
              description: 'Community organizer and food security advocate for 15 years.',
            },
            {
              name: 'James Wilson',
              role: 'Technology Director',
              description:
                'Full-stack developer passionate about building solutions for social good.',
            },
            {
              name: 'Sarah Thompson',
              role: 'Partnerships Manager',
              description:
                'Relationship builder with expertise in NGO and corporate partnerships.',
            },
          ].map((member, i) => (
            <Card
              key={i}
              className="p-6 border border-border bg-card hover:shadow-lg transition-all"
            >
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4">
                <span className="text-sm font-bold text-primary-foreground">
                  {member.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </span>
              </div>
              <h3 className="font-semibold text-foreground">{member.name}</h3>
              <p className="text-sm text-primary font-medium mt-1">{member.role}</p>
              <p className="text-sm text-muted-foreground mt-3">{member.description}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 py-20">
        <div className="bg-card border border-border rounded-2xl p-12 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Join Our Mission
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Whether as a donor, volunteer, or partner, you can make a real difference.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/signup">
              <Button className="bg-gradient-to-r from-primary to-secondary hover:shadow-lg">
                Get Started
              </Button>
            </Link>
            <Link href="/">
              <Button variant="outline" className="border-border hover:bg-muted">
                Learn More
              </Button>
            </Link>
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
