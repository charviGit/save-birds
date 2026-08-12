import { AdminLayout } from '@/layouts/AdminLayout'
import { Card } from '@/components/ui'
import { ErrorState } from '@/components/ui'
import { useAsync } from '@/hooks/useAsync'
import { fetchRescueRequests } from '@/services/api/requests'

const statCards = [
  { label: 'Pending Requests', icon: '🕐', tone: 'text-amber-600' },
  { label: 'Active Rescues', icon: '🚑', tone: 'text-clay' },
  { label: 'Rescued This Month', icon: '✅', tone: 'text-forest' },
  { label: 'Active Volunteers', icon: '🧑‍🤝‍🧑', tone: 'text-forest' },
]

export default function AdminDashboard() {
  const { status, error, refetch } = useAsync(() => fetchRescueRequests(), [])

  return (
    <AdminLayout title="Dashboard">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((s) => (
          <Card key={s.label}>
            <div className="flex items-center justify-between">
              <span className="text-2xl">{s.icon}</span>
              <span className={`text-3xl font-semibold ${s.tone}`}>—</span>
            </div>
            <p className="mt-3 text-sm font-medium text-ink/60">{s.label}</p>
          </Card>
        ))}
      </div>

      <div className="mt-8">
        <Card>
          <h2 className="text-lg font-semibold text-forest-dark">Recent Rescue Requests</h2>
          <p className="mt-1 text-sm text-ink/50">Live data will appear here once connected to the Django API.</p>
          <div className="mt-6">
            {status === 'loading' && (
              <div className="flex flex-col items-center justify-center gap-3 py-12 text-forest">
                <span className="h-8 w-8 animate-spin rounded-full border-4 border-forest/20 border-t-forest" />
                <p className="text-sm text-ink/50">Loading recent requests…</p>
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
        </Card>
      </div>
    </AdminLayout>
  )
}
