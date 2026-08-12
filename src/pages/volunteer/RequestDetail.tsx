import { useParams, Link } from 'react-router-dom'
import { VolunteerLayout } from '@/layouts/VolunteerLayout'
import { Card, Button, ErrorState } from '@/components/ui'
import { useAsync } from '@/hooks/useAsync'
import { fetchRescueRequestById } from '@/services/api/requests'

export default function VolunteerRequestDetail() {
  const { id } = useParams<{ id: string }>()
  const { status, error, refetch } = useAsync(() => fetchRescueRequestById(id ?? ''), [id])

  return (
    <VolunteerLayout title={`Request #${id ?? ''}`}>
      <Link to="/volunteer/requests" className="mb-6 inline-flex items-center gap-1 text-sm font-semibold text-forest hover:underline">
        ← Back to available requests
      </Link>

      {status === 'loading' && (
        <div className="flex flex-col items-center justify-center gap-3 py-16 text-forest">
          <span className="h-8 w-8 animate-spin rounded-full border-4 border-forest/20 border-t-forest" />
          <p className="text-sm text-ink/50">Loading request details…</p>
        </div>
      )}

      {status === 'error' && (
        <ErrorState
          title="Not connected to backend"
          description={error ?? `Details for request ${id} aren't available yet.`}
          onRetry={refetch}
        />
      )}

      {(status === 'error' || status === 'empty') && (
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <h2 className="text-lg font-semibold text-forest-dark">Report Details</h2>
            <p className="mt-1 text-sm text-ink/50">
              Reporter contact, bird condition, description, location and media will appear
              here once connected to the backend.
            </p>
          </Card>
          <Card>
            <h2 className="text-lg font-semibold text-forest-dark">Actions</h2>
            <div className="mt-4 space-y-3">
              <Button fullWidth disabled>Accept Request</Button>
              <Button fullWidth variant="outline" disabled>Mark as Rescued</Button>
              <p className="text-center text-xs text-ink/40">Actions enable once the API is connected.</p>
            </div>
          </Card>
        </div>
      )}
    </VolunteerLayout>
  )
}
