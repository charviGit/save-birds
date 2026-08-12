import type { HTMLAttributes, ReactNode } from 'react'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  padded?: boolean
  hoverable?: boolean
}

export function Card({ children, padded = true, hoverable = false, className = '', ...rest }: CardProps) {
  return (
    <div
      className={`rounded-2xl border border-forest/10 bg-white shadow-card ${padded ? 'p-6' : ''} ${
        hoverable ? 'transition-shadow hover:shadow-soft' : ''
      } ${className}`}
      {...rest}
    >
      {children}
    </div>
  )
}

export function CardHeader({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mb-4 flex items-center justify-between ${className}`}>{children}</div>
}
