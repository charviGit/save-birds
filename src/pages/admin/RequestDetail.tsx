import { useParams, Link } from 'react-router-dom'
import { AdminLayout } from '@/layouts/AdminLayout'
import { Card, Select, Button, ErrorState } from '@/components/ui'
import { useAsync } from '@/hooks/useAsync'
import { fetchRescueRequestById } from '@/services/api/requests'

export default function AdminRequestDetail() {
  const { id } = useParams<{ id: string }>()
  const { status, error, refetch } = useAsync(() => fetchRescueRequestById(id ?? ''), [id])

  return (
    <AdminLayout title={`Request #${id ?? ''}`}>
      <Link to="/admin/requests" className="mb-6 inline-flex items-center gap-1 text-sm font-semibold text-forest hover:underline">
        ← Back to all requests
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
          description={error ?? `Details for request ${id} aren't available yet — the API endpoint isn't wired up.`}
          onRetry={refetch}
        />
      )}

      {(status === 'error' || status === 'empty') && (
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <h2 className="text-lg font-semibold text-forest-dark">Report Details</h2>
            <p className="mt-1 text-sm text-ink/50">
              This layout will populate with reporter info, bird condition, description, and
              media once connected to <code className="rounded bg-forest/5 px-1">GET /requests/{'{id}'}/</code>.
            </p>
          </Card>

          <Card>
            <h2 className="text-lg font-semibold text-forest-dark">Manage Request</h2>
            <div className="mt-4 space-y-4">
              <Select label="Update Status" disabled>
                <option>Pending</option>
                <option>Assigned</option>
                <option>In Progress</option>
                <option>Rescued</option>
                <option>Closed</option>
              </Select>
              <Select label="Assign Volunteer" disabled>
                <option>Select a volunteer…</option>
              </Select>
              <Button fullWidth disabled>
                Save Changes
              </Button>
              <p className="text-center text-xs text-ink/40">Actions enable once the API is connected.</p>
            </div>
          </Card>
        </div>
      )}
    </AdminLayout>
  )
}
