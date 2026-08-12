import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { LinkButton } from '@/components/ui'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Mission', href: '#mission' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Volunteer', href: '#volunteer' },
  { label: 'Contact', href: '#contact' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-40 border-b border-forest/10 bg-cream/90 backdrop-blur">
      <nav className="container-page flex h-18 items-center justify-between py-3">
        <Link to="/" className="flex items-center gap-2 font-display text-xl font-semibold text-forest-dark">
          <span aria-hidden>🕊️</span> Save Birds
        </Link>

        <ul className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-sm font-medium text-ink/70 transition-colors hover:text-forest">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <NavLink to="/login/volunteer" className="text-sm font-semibold text-forest hover:underline">
            Volunteer Login
          </NavLink>
          <LinkButton to="/report" size="sm">
            Report Injured Bird
          </LinkButton>
        </div>

        <button
          className="p-2 text-forest-dark lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <span className="text-2xl">{open ? '✕' : '☰'}</span>
        </button>
      </nav>

      {open && (
        <div className="border-t border-forest/10 bg-cream px-5 pb-6 pt-2 lg:hidden">
          <ul className="flex flex-col gap-4">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="text-base font-medium text-ink/80">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-col gap-3">
            <NavLink to="/login/volunteer" onClick={() => setOpen(false)} className="text-center text-sm font-semibold text-forest">
              Volunteer Login
            </NavLink>
            <LinkButton to="/report" fullWidth onClick={() => setOpen(false)}>
              Report Injured Bird
            </LinkButton>
          </div>
        </div>
      )}
    </header>
  )
}
