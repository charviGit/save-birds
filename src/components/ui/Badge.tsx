import type { ReactNode } from 'react'

export function Badge({ children, tone = 'forest' }: { children: ReactNode; tone?: 'forest' | 'clay' | 'sky' }) {
  const tones = {
    forest: 'bg-forest/10 text-forest-dark',
    clay: 'bg-clay/15 text-clay',
    sky: 'bg-sky/40 text-forest-dark',
  }
  return <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${tones[tone]}`}>{children}</span>
}
