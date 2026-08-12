import { VolunteerLayout } from '@/layouts/VolunteerLayout'
import { Card, Select, ErrorState } from '@/components/ui'
import { useAsync } from '@/hooks/useAsync'
import { fetchRescueRequests } from '@/services/api/requests'
import { useState } from 'react'

export default function VolunteerRequests() {
  const [radius, setRadius] = useState('5')
  const { status, error, refetch } = useAsync(() => fetchRescueRequests(), [radius])

  return (
    <VolunteerLayout title="Available Rescue Requests">
      <Card className="mb-6">
        <div className="max-w-xs">
          <Select label="Search Radius" value={radius} onChange={(e) => setRadius(e.target.value)}>
            <option value="2">Within 2 km</option>
            <option value="5">Within 5 km</option>
            <option value="10">Within 10 km</option>
            <option value="25">Within 25 km</option>
          </Select>
        </div>
      </Card>

      {status === 'loading' && (
        <div className="flex flex-col items-center justify-center gap-3 py-16 text-forest">
          <span className="h-8 w-8 animate-spin rounded-full border-4 border-forest/20 border-t-forest" />
          <p className="text-sm text-ink/50">Finding requests near you…</p>
        </div>
      )}

      {status === 'error' && (
        <ErrorState
          title="Not connected to backend"
          description={error ?? 'The rescue requests API endpoint isn\'t wired up yet.'}
          onRetry={refetch}
        />
      )}
    </VolunteerLayout>
  )
}
