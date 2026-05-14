'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Heart,
  Users,
  Utensils,
  BarChart3,
  Settings,
  LogOut,
  Menu,
  X,
} from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'

interface NavItem {
  label: string
  href: string
  icon: React.ReactNode
}

interface SidebarNavProps {
  userRole: 'donor' | 'ngo' | 'volunteer' | 'admin' | 'guest'
  userName?: string
}

export function SidebarNav({ userRole, userName }: SidebarNavProps) {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)

  const navItems: Record<string, NavItem[]> = {
    guest: [
      { label: 'Home', href: '/', icon: <Heart className="w-5 h-5" /> },
      { label: 'Discover', href: '/discover', icon: <Utensils className="w-5 h-5" /> },
      { label: 'About', href: '/about', icon: <Users className="w-5 h-5" /> },
    ],
    donor: [
      { label: 'Dashboard', href: '/donor/dashboard', icon: <BarChart3 className="w-5 h-5" /> },
      { label: 'Donate Food', href: '/donor/donate', icon: <Utensils className="w-5 h-5" /> },
      { label: 'My Donations', href: '/donor/donations', icon: <Heart className="w-5 h-5" /> },
      { label: 'Settings', href: '/donor/settings', icon: <Settings className="w-5 h-5" /> },
    ],
    ngo: [
      { label: 'Dashboard', href: '/ngo/dashboard', icon: <BarChart3 className="w-5 h-5" /> },
      { label: 'Available Food', href: '/ngo/food-requests', icon: <Utensils className="w-5 h-5" /> },
      { label: 'My Requests', href: '/ngo/requests', icon: <Heart className="w-5 h-5" /> },
      { label: 'Settings', href: '/ngo/settings', icon: <Settings className="w-5 h-5" /> },
    ],
    volunteer: [
      { label: 'Dashboard', href: '/volunteer/dashboard', icon: <BarChart3 className="w-5 h-5" /> },
      { label: 'Available Tasks', href: '/volunteer/tasks', icon: <Utensils className="w-5 h-5" /> },
      { label: 'My Tasks', href: '/volunteer/my-tasks', icon: <Heart className="w-5 h-5" /> },
      { label: 'Settings', href: '/volunteer/settings', icon: <Settings className="w-5 h-5" /> },
    ],
    admin: [
      { label: 'Dashboard', href: '/admin/dashboard', icon: <BarChart3 className="w-5 h-5" /> },
      { label: 'Users', href: '/admin/users', icon: <Users className="w-5 h-5" /> },
      { label: 'Reports', href: '/admin/reports', icon: <Utensils className="w-5 h-5" /> },
      { label: 'Settings', href: '/admin/settings', icon: <Settings className="w-5 h-5" /> },
    ],
  }

  const items = navItems[userRole] || navItems.guest

  return (
    <>
      {/* Mobile Menu Toggle */}
      <Button
        variant="ghost"
        size="icon"
        className="lg:hidden fixed top-4 left-4 z-40 hover-lift"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={isOpen}
        aria-controls="sidebar-nav"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </Button>

      {/* Sidebar */}
      <aside
        id="sidebar-nav"
        role="navigation"
        aria-label="Main navigation"
        className={`fixed left-0 top-0 h-screen w-64 glass border-r border-white/20 card-shadow transition-all duration-300 z-30 ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="p-6 h-full flex flex-col">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 mb-8 group animate-slide-in-left" aria-label="FoodBridge home">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <Heart className="w-6 h-6 text-primary-foreground" aria-hidden="true" />
            </div>
            <span className="text-xl font-bold text-foreground">FoodBridge</span>
          </Link>

          {/* User Info */}
          {userName && (
            <div className="mb-8 p-4 glass rounded-lg border-white/10 animate-slide-in-left" style={{ animationDelay: '0.1s' }}>
              <p className="text-sm text-muted-foreground">Logged in as</p>
              <p className="font-semibold text-foreground truncate" title={userName}>{userName}</p>
            </div>
          )}

          {/* Navigation Items */}
          <nav className="flex-1 space-y-2" aria-label="Sidebar menu">
            {items.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                aria-current={pathname === item.href ? 'page' : undefined}
                title={item.label}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 group animate-slide-in-left ${
                  pathname === item.href
                    ? 'bg-primary/20 text-primary border-l-2 border-primary'
                    : 'text-muted-foreground hover:text-foreground hover:bg-white/5'
                }`}
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <span className="group-hover:scale-110 transition-transform duration-300" aria-hidden="true">{item.icon}</span>
                <span className="text-sm font-medium">{item.label}</span>
              </Link>
            ))}
          </nav>

          {/* Logout Button */}
          <Button
            variant="outline"
            className="w-full justify-start gap-3 hover-lift animate-slide-in-left"
            style={{ animationDelay: `${items.length * 0.05}s` }}
            aria-label="Logout from your account"
          >
            <LogOut className="w-5 h-5" aria-hidden="true" />
            Logout
          </Button>
        </div>
      </aside>
    </>
  )
}
