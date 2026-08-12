import { useState } from 'react'
import { AdminLayout } from '@/layouts/AdminLayout'
import { Card, Input, Select, ErrorState } from '@/components/ui'
import { useAsync } from '@/hooks/useAsync'
import { fetchRescueRequests } from '@/services/api/requests'
import type { RequestStatus } from '@/types'

const statusOptions: { value: RequestStatus | ''; label: string }[] = [
  { value: '', label: 'All Statuses' },
  { value: 'pending', label: 'Pending' },
  { value: 'assigned', label: 'Assigned' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'rescued', label: 'Rescued' },
  { value: 'closed', label: 'Closed' },
  { value: 'cancelled', label: 'Cancelled' },
]

export default function AdminRequests() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<RequestStatus | ''>('')
  const [birdType, setBirdType] = useState('')

  const { status, error, refetch } = useAsync(
    () => fetchRescueRequests({ search, status: statusFilter || undefined, birdType: birdType || undefined }),
    [search, statusFilter, birdType],
  )

  return (
    <AdminLayout title="Rescue Requests">
      <Card className="mb-6">
        <div className="grid gap-4 sm:grid-cols-3">
          <Input
            label="Search"
            placeholder="Search by name, location…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Select label="Status" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as RequestStatus | '')}>
            {statusOptions.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </Select>
          <Input
            label="Bird Type"
            placeholder="e.g. Kite, Pigeon"
            value={birdType}
            onChange={(e) => setBirdType(e.target.value)}
          />
        </div>
      </Card>

      <Card padded={false}>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="border-b border-forest/10 text-xs font-semibold uppercase tracking-wide text-ink/50">
              <tr>
                <th className="px-6 py-4">Reporter</th>
                <th className="px-6 py-4">Bird Type</th>
                <th className="px-6 py-4">Location</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Reported</th>
                <th className="px-6 py-4">Volunteer</th>
              </tr>
            </thead>
          </table>
          <div className="px-6 py-10">
            {status === 'loading' && (
              <div className="flex flex-col items-center justify-center gap-3 py-8 text-forest">
                <span className="h-8 w-8 animate-spin rounded-full border-4 border-forest/20 border-t-forest" />
                <p className="text-sm text-ink/50">Loading rescue requests…</p>
              </div>
            )}
            {status === 'error' && (
              <ErrorState
                title="Not connected to backend"
                description={error ?? 'The rescue requests API endpoint isn\'t wired up yet.'}
                onRetry={refetch}
              />
            )}
          </div>
        </div>
      </Card>
    </AdminLayout>
  )
}
