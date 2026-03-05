"use client"

import { type ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface GlassCardProps {
  children: ReactNode
  className?: string
}

export function GlassCard({ children, className }: GlassCardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-white/10 bg-[rgba(255,255,255,0.04)] p-5 backdrop-blur-xl',
        className,
      )}
    >
      {children}
    </div>
  )
}
