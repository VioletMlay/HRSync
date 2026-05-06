import { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface CardProps {
  children: ReactNode
  className?: string
  hover?: boolean
  glass?: boolean
}

export default function Card({ children, className, hover, glass }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-outline-variant/30 bg-white',
        hover && 'hover-lift',
        glass && 'glass-card',
        className
      )}
    >
      {children}
    </div>
  )
}
