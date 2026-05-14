import Link from 'next/link'
import { Button } from '@/components/ui/button'
import {
  Heart,
  Users,
  Utensils,
  BarChart3,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  TrendingUp,
  Shield,
} from 'lucide-react'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-muted/30">
      {/* Navigation */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50 transition-all duration-300">
        <nav className="max-w-7xl mx-auto px-4 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <Heart className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
              FoodBridge
            </span>
          </Link>
          <div className="flex items-center gap-4">
            <Link
              href="/auth/login"
              className="text-sm font-medium text-foreground hover:text-primary transition-colors duration-300"
            >
              Login
            </Link>
            <Link href="/auth/signup">
              <Button className="bg-gradient-to-r from-primary to-secondary hover:shadow-lg hover:scale-105 transition-all duration-300">
                Get Started
              </Button>
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 animate-fade-in">
            <div className="inline-block bg-accent/20 text-accent px-4 py-2 rounded-full text-sm font-medium hover:bg-accent/30 transition-colors duration-300">
              <Sparkles className="w-4 h-4 inline mr-2" />
              Transform Food Waste Into Hope
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold text-foreground leading-tight">
              Connect <span className="gradient-text animate-gradient">generosity</span> with{' '}
              <span className="gradient-text">purpose</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              FoodBridge connects donors, NGOs, and volunteers to reduce food waste while addressing hunger.
              Every donation makes a difference.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/auth/signup">
                <Button size="lg" className="w-full sm:w-auto bg-gradient-to-r from-primary to-secondary hover-lift group">
                  Start Donating
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/discover">
                <Button size="lg" variant="outline" className="w-full sm:w-auto hover-lift">
                  Explore Impact
                  <TrendingUp className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Hero Image with Animation */}
          <div className="relative h-96 lg:h-full flex items-center justify-center animate-slide-in-right">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 via-secondary/20 to-accent/20 rounded-3xl blur-3xl animate-pulse-scale"></div>
            <div className="relative glass rounded-3xl p-8 border-white/20 card-shadow">
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-4 bg-white/5 rounded-xl hover-lift">
                  <Heart className="w-6 h-6 text-primary animate-pulse" />
                  <div>
                    <p className="font-semibold text-sm">50K+ Donations</p>
                    <p className="text-xs text-muted-foreground">this month</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-white/5 rounded-xl hover-lift">
                  <Users className="w-6 h-6 text-secondary animate-pulse" />
                  <div>
                    <p className="font-semibold text-sm">2K+ Organizations</p>
                    <p className="text-xs text-muted-foreground">actively helping</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-white/5 rounded-xl hover-lift">
                  <Utensils className="w-6 h-6 text-accent animate-pulse" />
                  <div>
                    <p className="font-semibold text-sm">1M+ Meals Saved</p>
                    <p className="text-xs text-muted-foreground">from waste</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 py-20">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl font-bold text-foreground mb-4">How It Works</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Three simple steps to make a real impact on your community
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              step: 1,
              title: 'Donate Food',
              description: 'Share your surplus food through our platform',
              icon: Heart,
            },
            {
              step: 2,
              title: 'Organizations Claim',
              description: 'NGOs discover and claim available donations nearby',
              icon: Users,
            },
            {
              step: 3,
              title: 'Volunteers Deliver',
              description: 'Community volunteers help coordinate logistics',
              icon: Utensils,
            },
          ].map((item, index) => (
            <div
              key={index}
              className="glass p-8 rounded-2xl border-white/20 card-shadow hover-lift group cursor-pointer"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="mb-6">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300">
                  <item.icon className="w-7 h-7 text-primary-foreground" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Step {item.step}: {item.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 py-20">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl font-bold text-foreground mb-4">Features for Everyone</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Tailored solutions for donors, organizations, and volunteers
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: 'Real-time Notifications', description: 'Get instant updates on donations and requests', icon: Sparkles },
            { title: 'Location-based Discovery', description: 'Find nearby donations and opportunities', icon: TrendingUp },
            { title: 'Impact Tracking', description: 'See your contribution to reducing food waste', icon: BarChart3 },
            { title: 'Verified Organizations', description: 'Support trusted NGOs in your community', icon: Shield },
            { title: 'Volunteer Coordination', description: 'Easy logistics and delivery management', icon: Users },
            { title: 'Mobile Friendly', description: 'Access FoodBridge anywhere, anytime', icon: Heart },
          ].map((feature, index) => (
            <div
              key={index}
              className="glass p-6 rounded-xl border-white/20 card-shadow hover-lift transition-all duration-300"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <feature.icon className="w-8 h-8 text-primary mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Impact Stats Section */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 py-20">
        <div className="glass rounded-3xl p-12 border-white/20 card-shadow">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4">Our Impact</h2>
            <p className="text-lg text-muted-foreground">Together we&apos;re making a difference</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { label: 'Food Rescued', value: '1M+', unit: 'kg' },
              { label: 'Meals Provided', value: '500K+', unit: '' },
              { label: 'CO2 Saved', value: '2K+', unit: 'tons' },
              { label: 'Lives Impacted', value: '100K+', unit: '' },
            ].map((stat, index) => (
              <div key={index} className="text-center animate-bounce-in">
                <div className="text-4xl font-bold gradient-text mb-2">{stat.value}</div>
                <p className="text-muted-foreground text-sm">{stat.label}</p>
                {stat.unit && <p className="text-xs text-muted-foreground/70">{stat.unit}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 py-20">
        <div className="relative overflow-hidden rounded-3xl glass border-white/20 p-12 text-center card-shadow">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 animate-gradient"></div>
          <div className="relative z-10 space-y-6">
            <h2 className="text-4xl font-bold text-foreground">Ready to Make a Difference?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Join thousands of donors, NGOs, and volunteers reducing food waste and fighting hunger.
            </p>
            <Link href="/auth/signup">
              <Button size="lg" className="bg-gradient-to-r from-primary to-secondary hover-lift group">
                Get Started Today
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 bg-background/50 backdrop-blur-sm py-12">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <Link href="/" className="flex items-center gap-2 mb-4 group">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                  <Heart className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="font-bold text-foreground group-hover:text-primary transition-colors">FoodBridge</span>
              </Link>
              <p className="text-sm text-muted-foreground">Connecting generosity with purpose.</p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/discover" className="hover:text-primary transition-colors">Discover</Link></li>
                <li><Link href="/about" className="hover:text-primary transition-colors">About</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Community</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Blog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Terms</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border/50 pt-8 flex items-center justify-between text-sm text-muted-foreground">
            <p>© 2024 FoodBridge. All rights reserved.</p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-primary transition-colors">Twitter</a>
              <a href="#" className="hover:text-primary transition-colors">LinkedIn</a>
              <a href="#" className="hover:text-primary transition-colors">Instagram</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
