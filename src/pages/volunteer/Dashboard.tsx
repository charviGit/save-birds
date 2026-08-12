import { VolunteerLayout } from '@/layouts/VolunteerLayout'
import { Card, ErrorState } from '@/components/ui'
import { useAsync } from '@/hooks/useAsync'
import { fetchRescueRequests } from '@/services/api/requests'

const stats = [
  { label: 'Assigned to You', icon: '📌' },
  { label: 'Completed Rescues', icon: '✅' },
  { label: 'Hours This Month', icon: '⏱️' },
]

export default function VolunteerDashboard() {
  const { status, error, refetch } = useAsync(() => fetchRescueRequests(), [])

  return (
    <VolunteerLayout title="Dashboard">
      <div className="grid gap-5 sm:grid-cols-3">
        {stats.map((s) => (
          <Card key={s.label}>
            <span className="text-2xl">{s.icon}</span>
            <p className="mt-3 text-3xl font-semibold text-forest">—</p>
            <p className="mt-1 text-sm font-medium text-ink/60">{s.label}</p>
          </Card>
        ))}
      </div>

      <Card className="mt-8">
        <h2 className="text-lg font-semibold text-forest-dark">Nearby Rescue Requests</h2>
        <p className="mt-1 text-sm text-ink/50">New requests near your registered area will show up here.</p>
        <div className="mt-6">
          {status === 'loading' && (
            <div className="flex flex-col items-center justify-center gap-3 py-8 text-forest">
              <span className="h-8 w-8 animate-spin rounded-full border-4 border-forest/20 border-t-forest" />
              <p className="text-sm text-ink/50">Loading nearby requests…</p>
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
    </VolunteerLayout>
  )
}
