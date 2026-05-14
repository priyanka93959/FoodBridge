'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Heart, ArrowRight, Users, Utensils, AlertCircle } from 'lucide-react'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

export default function SignupPage() {
  const router = useRouter()
  const supabase = createClient()
  const [selectedRole, setSelectedRole] = useState<'donor' | 'ngo' | 'volunteer' | null>(null)
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [organizationName, setOrganizationName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [agreeToTerms, setAgreeToTerms] = useState(false)
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const roles = [
    {
      id: 'donor',
      label: 'Food Donor',
      description: 'Restaurant, business, or individual',
      icon: Utensils,
    },
    {
      id: 'ngo',
      label: 'NGO / Organization',
      description: 'Receive and distribute food',
      icon: Users,
    },
    {
      id: 'volunteer',
      label: 'Volunteer',
      description: 'Help coordinate & deliver',
      icon: Heart,
    },
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!selectedRole) {
      setError('Please select a role')
      return
    }

    if (!firstName.trim() || !lastName.trim()) {
      setError('Please enter your name')
      return
    }

    if (selectedRole === 'ngo' && !organizationName.trim()) {
      setError('Please enter your organization name')
      return
    }

    if (!email.trim() || !password.trim()) {
      setError('Please enter email and password')
      return
    }

    if (!agreeToTerms) {
      setError('Please agree to the terms')
      return
    }

    setIsLoading(true)

    try {
      const { data, error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo:
            process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL ??
            `${window.location.origin}/auth/callback`,
          data: {
            first_name: firstName,
            last_name: lastName,
            role: selectedRole,
            organization_name: organizationName,
          },
        },
      })

      if (authError) {
        setError(authError.message || 'Failed to sign up')
        setIsLoading(false)
        return
      }

      if (data?.user) {
        const dashboardRoutes: Record<string, string> = {
          donor: '/donor/dashboard',
          ngo: '/ngo/dashboard',
          volunteer: '/volunteer/dashboard',
        }
        router.push(dashboardRoutes[selectedRole] || '/donor/dashboard')
      }
    } catch (err) {
      setError('An error occurred. Please try again.')
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-background via-background to-muted/30 p-4">
      <div className="w-full max-w-2xl">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 mb-8 justify-center group">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
            <Heart className="w-6 h-6 text-primary-foreground" />
          </div>
          <span className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
            FoodBridge
          </span>
        </Link>

        {/* Card */}
        <div className="bg-card border border-border rounded-2xl p-8 space-y-6">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-foreground">Create Your Account</h1>
            <p className="text-muted-foreground mt-2">Join FoodBridge and make a difference</p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4 flex gap-3">
              <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
              <p className="text-sm text-destructive">{error}</p>
            </div>
          )}

          {/* Role Selection */}
          <div>
            <label className="text-sm font-medium text-foreground block mb-4">
              What best describes you?
            </label>
            <div className="grid md:grid-cols-3 gap-4">
              {roles.map((role) => {
                const Icon = role.icon
                const isSelected = selectedRole === role.id
                return (
                  <button
                    key={role.id}
                    onClick={() => setSelectedRole(role.id as 'donor' | 'ngo' | 'volunteer')}
                    disabled={isLoading}
                    className={`p-4 rounded-lg border-2 transition-all duration-200 text-left ${
                      isSelected
                        ? 'border-primary bg-primary/5'
                        : 'border-border bg-muted/30 hover:border-border/70'
                    } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`w-6 h-6 rounded border-2 flex items-center justify-center flex-shrink-0 mt-0.5 ${
                          isSelected
                            ? 'border-primary bg-primary'
                            : 'border-border'
                        }`}
                      >
                        {isSelected && (
                          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                      <div className="flex-1">
                        <p className={`font-semibold ${isSelected ? 'text-foreground' : 'text-muted-foreground'}`}>
                          {role.label}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">{role.description}</p>
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Form */}
          {selectedRole && (
            <form className="space-y-4 animate-in fade-in duration-300" onSubmit={handleSubmit}>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-foreground block mb-2">
                    First Name
                  </label>
                  <Input
                    type="text"
                    placeholder="John"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="w-full bg-muted/50 border-border focus:border-primary"
                    disabled={isLoading}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground block mb-2">
                    Last Name
                  </label>
                  <Input
                    type="text"
                    placeholder="Doe"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="w-full bg-muted/50 border-border focus:border-primary"
                    disabled={isLoading}
                  />
                </div>
              </div>

              {selectedRole === 'ngo' && (
                <div>
                  <label className="text-sm font-medium text-foreground block mb-2">
                    Organization Name
                  </label>
                  <Input
                    type="text"
                    placeholder="Community Food Bank"
                    value={organizationName}
                    onChange={(e) => setOrganizationName(e.target.value)}
                    className="w-full bg-muted/50 border-border focus:border-primary"
                    disabled={isLoading}
                  />
                </div>
              )}

              <div>
                <label className="text-sm font-medium text-foreground block mb-2">
                  Email Address
                </label>
                <Input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-muted/50 border-border focus:border-primary"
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
                  className="w-full bg-muted/50 border-border focus:border-primary"
                  disabled={isLoading}
                />
              </div>

              <label className="flex items-start gap-3 cursor-pointer">
                <input 
                  type="checkbox" 
                  className="w-4 h-4 rounded border-border mt-1"
                  checked={agreeToTerms}
                  onChange={(e) => setAgreeToTerms(e.target.checked)}
                  disabled={isLoading}
                />
                <span className="text-sm text-muted-foreground">
                  I agree to the{' '}
                  <Link href="/" className="text-primary hover:text-primary/80 transition-colors">
                    Terms of Service
                  </Link>{' '}
                  and{' '}
                  <Link href="/" className="text-primary hover:text-primary/80 transition-colors">
                    Privacy Policy
                  </Link>
                </span>
              </label>

              <Button 
                className="w-full bg-gradient-to-r from-primary to-secondary hover:shadow-lg transition-all text-base h-10"
                disabled={isLoading}
              >
                {isLoading ? 'Creating Account...' : 'Create Account'}
                {!isLoading && <ArrowRight className="w-4 h-4 ml-2" />}
              </Button>
            </form>
          )}

          {/* Sign In Link */}
          <p className="text-center text-sm text-muted-foreground">
            Already have an account?{' '}
            <Link
              href="/auth/login"
              className="font-medium text-primary hover:text-primary/80 transition-colors"
            >
              Sign in
            </Link>
          </p>
        </div>

        {/* Footer Link */}
        <p className="text-center text-xs text-muted-foreground mt-6">
          By creating an account, you agree to our Terms of Service and Privacy Policy
        </p>
      </div>
    </div>
  )
}
