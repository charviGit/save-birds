import { AdminLayout } from '@/layouts/AdminLayout'
import { Card, ErrorState } from '@/components/ui'

export default function AdminReports() {
  return (
    <AdminLayout title="Reports">
      <div className="grid gap-5 sm:grid-cols-3">
        {['Total Rescues', 'Success Rate', 'Avg. Response Time'].map((label) => (
          <Card key={label}>
            <p className="text-3xl font-semibold text-forest">—</p>
            <p className="mt-2 text-sm font-medium text-ink/60">{label}</p>
          </Card>
        ))}
      </div>

      <Card className="mt-6">
        <h2 className="text-lg font-semibold text-forest-dark">Rescues Over Time</h2>
        <p className="mt-1 text-sm text-ink/50">
          Chart will render here once connected to the reporting endpoint.
        </p>
        <div className="mt-6">
          <ErrorState
            title="Not connected to backend"
            description="Aggregated reporting data isn't available yet — this view will populate once the Django REST reports endpoint is wired up."
          />
        </div>
      </Card>
    </AdminLayout>
  )
}
