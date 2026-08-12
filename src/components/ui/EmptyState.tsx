import type { ReactNode } from 'react'

export function EmptyState({
  title,
  description,
  icon = '🪶',
  action,
}: {
  title: string
  description?: string
  icon?: string
  action?: ReactNode
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-forest/20 bg-forest/[0.03] px-6 py-16 text-center">
      <span className="text-4xl">{icon}</span>
      <h3 className="text-lg font-semibold text-forest-dark">{title}</h3>
      {description && <p className="max-w-sm text-sm text-ink/60">{description}</p>}
      {action}
    </div>
  )
}
