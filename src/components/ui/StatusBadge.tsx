import type { RequestStatus } from '@/types'

const statusStyles: Record<RequestStatus, string> = {
  pending: 'bg-amber-100 text-amber-800',
  assigned: 'bg-sky/40 text-forest-dark',
  in_progress: 'bg-clay/20 text-clay',
  rescued: 'bg-forest/15 text-forest-dark',
  closed: 'bg-gray-200 text-gray-600',
  cancelled: 'bg-red-100 text-red-700',
}

const statusLabels: Record<RequestStatus, string> = {
  pending: 'Pending',
  assigned: 'Assigned',
  in_progress: 'In Progress',
  rescued: 'Rescued',
  closed: 'Closed',
  cancelled: 'Cancelled',
}

export function StatusBadge({ status }: { status: RequestStatus }) {
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[status]}`}>
      {statusLabels[status]}
    </span>
  )
}
