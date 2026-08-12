import { AdminLayout } from '@/layouts/AdminLayout'
import { Card, Input, ErrorState } from '@/components/ui'
import { useAsync } from '@/hooks/useAsync'
import { fetchVolunteers } from '@/services/api/volunteers'
import { useState } from 'react'

export default function AdminVolunteers() {
  const [search, setSearch] = useState('')
  const { status, error, refetch } = useAsync(() => fetchVolunteers(), [])

  return (
    <AdminLayout title="Volunteer Registrations">
      <Card className="mb-6">
        <Input label="Search volunteers" placeholder="Search by name or city…" value={search} onChange={(e) => setSearch(e.target.value)} />
      </Card>

      <Card padded={false}>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-forest/10 text-xs font-semibold uppercase tracking-wide text-ink/50">
              <tr>
                <th className="px-6 py-4">Name</th>
                <th className="px-6 py-4">Mobile</th>
                <th className="px-6 py-4">City</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Rescues</th>
              </tr>
            </thead>
          </table>
          <div className="px-6 py-10">
            {status === 'loading' && (
              <div className="flex flex-col items-center justify-center gap-3 py-8 text-forest">
                <span className="h-8 w-8 animate-spin rounded-full border-4 border-forest/20 border-t-forest" />
                <p className="text-sm text-ink/50">Loading volunteers…</p>
              </div>
            )}
            {status === 'error' && (
              <ErrorState
                title="Not connected to backend"
                description={error ?? 'The volunteers API endpoint isn\'t wired up yet.'}
                onRetry={refetch}
              />
            )}
          </div>
        </div>
      </Card>
    </AdminLayout>
  )
}
