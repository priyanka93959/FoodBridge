'use client'

import { SidebarNav } from '@/components/sidebar-nav'
import { TopNav } from '@/components/top-nav'
import { createSkipLink } from '@/lib/accessibility'

interface DashboardLayoutProps {
  children: React.ReactNode
  userRole: 'donor' | 'ngo' | 'volunteer' | 'admin'
  userName?: string
}

export function DashboardLayout({
  children,
  userRole,
  userName = 'User',
}: DashboardLayoutProps) {
  const skipLink = createSkipLink('main-content')

  return (
    <div className="min-h-screen bg-background">
      {/* Skip to main content link */}
      <a {...skipLink}>
        Skip to main content
      </a>

      <SidebarNav userRole={userRole} userName={userName} />
      <TopNav userName={userName} userRole={userRole} />
      
      {/* Main content area */}
      <main
        id="main-content"
        role="main"
        aria-label={`${userRole} dashboard`}
        className="pt-20 pb-8 px-4 lg:px-8 lg:ml-64 min-h-screen focus:outline-none"
        tabIndex={-1}
      >
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  )
}
