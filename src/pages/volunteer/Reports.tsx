import { useState } from 'react'
import { VolunteerLayout } from '@/layouts/VolunteerLayout'
import { Card, Select, TextArea, Button, ErrorState } from '@/components/ui'
import { useAsync } from '@/hooks/useAsync'
import { fetchVolunteerReports, submitMonthlyReport } from '@/services/api/volunteers'

const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

export default function VolunteerReports() {
  const { status, error, refetch } = useAsync(() => fetchVolunteerReports('current-volunteer'), [])
  const [month, setMonth] = useState(months[new Date().getMonth()])
  const [notes, setNotes] = useState('')
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'submitting' | 'submitted' | 'error'>('idle')
  const [submitError, setSubmitError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitStatus('submitting')
    setSubmitError(null)
    try {
      const result = await submitMonthlyReport('current-volunteer', {
        month,
        rescuesCompleted: 0,
        hoursVolunteered: 0,
        notes,
      })
      if (result.error) throw new Error(result.error)
      setSubmitStatus('submitted')
    } catch (err) {
      setSubmitStatus('error')
      setSubmitError(err instanceof Error ? err.message : 'Could not submit report — backend not connected yet.')
    }
  }

  return (
    <VolunteerLayout title="Monthly Report">
      <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <Card>
          <h2 className="text-lg font-semibold text-forest-dark">Submit Monthly Report</h2>
          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <Select label="Month" value={month} onChange={(e) => setMonth(e.target.value)}>
              {months.map((m) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </Select>
            <TextArea
              label="Notes / Highlights"
              placeholder="Anything notable about your rescues this month?"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
            {submitStatus === 'error' && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{submitError}</div>
            )}
            {submitStatus === 'submitted' && (
              <div className="rounded-xl border border-forest/20 bg-forest/5 px-4 py-3 text-sm text-forest-dark">
                Report queued — it will sync once the backend is connected.
              </div>
            )}
            <Button type="submit" fullWidth loading={submitStatus === 'submitting'}>Submit Report</Button>
          </form>
        </Card>

        <Card>
          <h2 className="text-lg font-semibold text-forest-dark">Past Reports</h2>
          <div className="mt-4">
            {status === 'loading' && (
              <div className="flex flex-col items-center justify-center gap-3 py-10 text-forest">
                <span className="h-8 w-8 animate-spin rounded-full border-4 border-forest/20 border-t-forest" />
                <p className="text-sm text-ink/50">Loading past reports…</p>
              </div>
            )}
            {status === 'error' && (
              <ErrorState
                title="Not connected to backend"
                description={error ?? 'Report history isn\'t available yet.'}
                onRetry={refetch}
              />
            )}
          </div>
        </Card>
      </div>
    </VolunteerLayout>
  )
}
