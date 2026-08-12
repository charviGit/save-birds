import { useState, type ReactNode } from 'react'
import { VolunteerSidebar } from '@/components/layout/VolunteerSidebar'

export function VolunteerLayout({ children, title }: { children: ReactNode; title: string }) {
  const [drawerOpen, setDrawerOpen] = useState(false)

  return (
    <div className="flex min-h-screen bg-cream-dark">
      <div className="hidden lg:block">
        <VolunteerSidebar />
      </div>

      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="absolute inset-0 bg-ink/50" onClick={() => setDrawerOpen(false)} />
          <div className="relative">
            <VolunteerSidebar />
          </div>
        </div>
      )}

      <div className="flex min-h-screen flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-forest/10 bg-white px-5 py-4 lg:hidden">
          <p className="font-display text-lg font-semibold text-forest-dark">🕊️ Save Birds</p>
          <button onClick={() => setDrawerOpen(true)} className="p-2 text-forest-dark" aria-label="Open menu">
            ☰
          </button>
        </header>

        <div className="border-b border-forest/10 bg-white px-6 py-6 sm:px-10">
          <h1 className="text-2xl font-semibold text-forest-dark sm:text-3xl">{title}</h1>
        </div>

        <main className="flex-1 px-5 py-8 sm:px-10">{children}</main>
      </div>
    </div>
  )
}
