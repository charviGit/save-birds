import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

export function AuthLayout({
  children,
  title,
  subtitle,
  accent = 'forest',
}: {
  children: ReactNode
  title: string
  subtitle: string
  accent?: 'forest' | 'clay'
}) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div
        className={`relative hidden flex-col justify-between overflow-hidden p-12 text-cream lg:flex ${
          accent === 'forest' ? 'bg-forest-dark' : 'bg-clay'
        }`}
      >
        <div className="absolute inset-0 bg-feather-pattern opacity-40" />
        <Link to="/" className="relative z-10 flex items-center gap-2 font-display text-2xl font-semibold">
          <span aria-hidden>🕊️</span> Save Birds
        </Link>
        <div className="relative z-10 max-w-md">
          <p className="font-display text-3xl leading-snug">
            Every bird deserves a second chance to fly.
          </p>
          <p className="mt-4 text-cream/70">
            Sign in to coordinate rescues, track requests, and keep the network moving.
          </p>
        </div>
        <p className="relative z-10 text-sm text-cream/50">© {new Date().getFullYear()} Save Birds</p>
      </div>

      <div className="flex items-center justify-center bg-cream px-6 py-12">
        <div className="w-full max-w-sm">
          <Link to="/" className="mb-8 flex items-center gap-2 font-display text-xl font-semibold text-forest-dark lg:hidden">
            <span aria-hidden>🕊️</span> Save Birds
          </Link>
          <h1 className="text-3xl font-semibold text-forest-dark">{title}</h1>
          <p className="mt-2 text-ink/60">{subtitle}</p>
          <div className="mt-8">{children}</div>
        </div>
      </div>
    </div>
  )
}
