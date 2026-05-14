'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Heart, ArrowRight, AlertCircle } from 'lucide-react'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

export default function LoginPage() {
  const router = useRouter()
  const supabase = createClient()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    try {
      const { data, error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (authError) {
        setError(authError.message || 'Invalid email or password')
        setIsLoading(false)
        return
      }

      if (data?.user) {
        // Fetch user profile to get their role
        const { data: profile } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', data.user.id)
          .single()

        const dashboardRoutes: Record<string, string> = {
          donor: '/donor/dashboard',
          ngo: '/ngo/dashboard',
          volunteer: '/volunteer/dashboard',
          admin: '/admin/dashboard',
        }
        const role = profile?.role || 'donor'
        router.push(dashboardRoutes[role] || '/donor/dashboard')
      }
    } catch (err) {
      setError('An error occurred. Please try again.')
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-muted/30 p-4 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
      </div>

      {/* Content */}
      <div className="relative w-full max-w-md animate-fade-in">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 mb-8 justify-center group animate-slide-in-left">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
            <Heart className="w-6 h-6 text-primary-foreground" />
          </div>
          <span className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
            FoodBridge
          </span>
        </Link>

        {/* Card */}
        <div className="glass border-white/20 p-8 rounded-2xl card-shadow space-y-6 animate-slide-in-left" style={{ animationDelay: '0.1s' }}>
          <div className="text-center space-y-2">
            <h1 className="text-3xl font-bold text-foreground">Welcome Back</h1>
            <p className="text-muted-foreground">Sign in to your FoodBridge account</p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="glass border-white/20 bg-red-500/10 border-red-500/20 rounded-lg p-4 flex gap-3 animate-bounce-in">
              <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
            </div>
          )}

          {/* Demo Accounts Info - Moved to TESTING.md for security */}
          <div className="glass border-white/20 bg-blue-500/5 border-blue-500/20 rounded-lg p-4 hover-lift transition-all duration-300 animate-slide-in-left" style={{ animationDelay: '0.2s' }}>
            <p className="text-sm font-medium text-foreground mb-2">Getting Started?</p>
            <p className="text-sm text-muted-foreground">
              Check the <Link href="/docs" className="text-primary hover:underline">documentation</Link> for test credentials and setup instructions.
            </p>
          </div>

          {/* Form */}
          <form className="space-y-4 animate-slide-in-left" style={{ animationDelay: '0.3s' }} onSubmit={handleSubmit}>
            <div>
              <label className="text-sm font-medium text-foreground block mb-2">
                Email Address
              </label>
              <Input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-11 bg-white/5 border-white/20 hover:bg-white/10 focus:ring-primary transition-colors duration-300"
                disabled={isLoading}
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground block mb-2">
                Password
              </label>
              <Input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full h-11 bg-white/5 border-white/20 hover:bg-white/10 focus:ring-primary transition-colors duration-300"
                disabled={isLoading}
              />
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input type="checkbox" className="w-4 h-4 rounded border-white/20 bg-white/5 group-hover:bg-white/10 transition-colors" disabled={isLoading} />
                <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">Remember me</span>
              </label>
              <Link
                href="/auth/forgot-password"
                className="text-sm text-primary hover:text-primary/80 transition-colors duration-300"
              >
                Forgot password?
              </Link>
            </div>

            <Button 
              className="w-full bg-gradient-to-r from-primary to-secondary hover:shadow-lg hover-lift h-11 text-base group"
              disabled={isLoading}
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <span className="animate-spin">⚙️</span> Signing in...
                </span>
              ) : (
                <>
                  Sign In
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </Button>
          </form>

          {/* Divider */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-card text-muted-foreground">Or continue with</span>
            </div>
          </div>

          {/* Social Auth */}
          <div className="grid grid-cols-2 gap-3 animate-slide-in-left" style={{ animationDelay: '0.4s' }}>
            <Button
              variant="outline"
              className="border-white/20 hover:bg-white/5 hover-lift transition-all duration-300"
              disabled={isLoading}
            >
              Google
            </Button>
            <Button
              variant="outline"
              className="border-white/20 hover:bg-white/5 hover-lift transition-all duration-300"
              disabled={isLoading}
            >
              GitHub
            </Button>
          </div>

          {/* Sign Up Link */}
          <p className="text-center text-sm text-muted-foreground animate-slide-in-left" style={{ animationDelay: '0.5s' }}>
            Don't have an account?{' '}
            <Link
              href="/auth/signup"
              className="font-medium text-primary hover:text-primary/80 transition-colors duration-300"
            >
              Sign up
            </Link>
          </p>
        </div>

        {/* Footer Link */}
        <p className="text-center text-xs text-muted-foreground mt-8 animate-fade-in" style={{ animationDelay: '0.6s' }}>
          By signing in, you agree to our{' '}
          <Link href="/" className="text-primary hover:text-primary/80 transition-colors duration-300">
            Terms of Service
          </Link>{' '}
          and{' '}
          <Link href="/" className="text-primary hover:text-primary/80 transition-colors duration-300">
            Privacy Policy
          </Link>
        </p>

        {/* Decorative Text */}
        <div className="mt-8 flex justify-center gap-2 text-xs text-muted-foreground animate-float" style={{ animationDelay: '0.7s' }}>
          <span>🌱</span>
          <span>Reducing food waste, one donation at a time.</span>
          <span>🌱</span>
        </div>
      </div>
    </div>
  )
}
