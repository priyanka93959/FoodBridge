'use client'

import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Moon, Sun, User, Settings, LogOut, Bell } from 'lucide-react'
import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'

interface TopNavProps {
  userName?: string
  userRole?: string
}

export function TopNav({ userName = 'User', userRole = 'donor' }: TopNavProps) {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [hasNotifications, setHasNotifications] = useState(true)

  useEffect(() => setMounted(true), [])

  return (
    <header className="fixed top-0 left-0 right-0 h-16 glass border-b border-white/20 z-30 lg:ml-64 card-shadow">
      <div className="h-full px-6 flex items-center justify-between animate-fade-in">
        {/* Left side - Spacer for mobile */}
        <div className="hidden lg:block" />

        {/* Right side - Actions */}
        <div className="flex items-center gap-4">
          {/* Notifications */}
          <div className="relative animate-slide-in-right">
            <Button
              variant="ghost"
              size="icon"
              className="relative hover-lift group"
              onClick={() => setHasNotifications(false)}
            >
              <Bell className="w-5 h-5" />
              {hasNotifications && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-secondary rounded-full animate-pulse" />
              )}
            </Button>
          </div>

          {/* Theme Toggle */}
          <Button
            variant="ghost"
            size="icon"
            className="hover-lift group"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          >
            {mounted && (
              <>
                {theme === 'dark' ? (
                  <Sun className="w-5 h-5 transition-transform group-hover:rotate-90 duration-300" />
                ) : (
                  <Moon className="w-5 h-5 transition-transform group-hover:rotate-90 duration-300" />
                )}
              </>
            )}
          </Button>

          {/* User Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="flex items-center gap-2 hover-lift group">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <User className="w-4 h-4 text-primary-foreground" />
                </div>
                <span className="hidden sm:inline text-sm">{userName}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 animate-slide-in-right">
              <DropdownMenuLabel className="flex flex-col gap-1">
                <span>{userName}</span>
                <span className="text-xs font-normal text-muted-foreground capitalize">{userRole}</span>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="gap-2 cursor-pointer hover:bg-white/10 transition-colors duration-200">
                <User className="w-4 h-4" />
                <span>Profile</span>
              </DropdownMenuItem>
              <DropdownMenuItem className="gap-2 cursor-pointer hover:bg-white/10 transition-colors duration-200">
                <Settings className="w-4 h-4" />
                <span>Settings</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="gap-2 cursor-pointer text-red-500 hover:bg-red-500/10 transition-colors duration-200">
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}
