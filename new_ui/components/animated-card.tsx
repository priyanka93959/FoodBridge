'use client'

import { ReactNode } from 'react'

interface AnimatedCardProps {
  children: ReactNode
  className?: string
  hover?: boolean
  delay?: number
}

export function AnimatedCard({ children, className = '', hover = true, delay = 0 }: AnimatedCardProps) {
  return (
    <div
      className={`glass p-6 rounded-xl border-white/20 card-shadow transition-all duration-500 ${
        hover ? 'hover-lift' : ''
      } ${className}`}
      style={{
        animation: `fade-in 0.5s ease-out forwards`,
        animationDelay: `${delay}ms`,
        opacity: 0,
      }}
    >
      {children}
    </div>
  )
}

export function AnimatedCardGrid({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`grid gap-6 ${className}`}>
      {children}
    </div>
  )
}
