import { useState } from 'react'
import { VolunteerLayout } from '@/layouts/VolunteerLayout'
import { Card, Select, Button, EmptyState } from '@/components/ui'
import { updateVolunteerAvailability } from '@/services/api/volunteers'
import type { AvailabilitySlot } from '@/types'

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
const times = Array.from({ length: 24 }, (_, h) => `${h.toString().padStart(2, '0')}:00`)

export default function VolunteerAvailability() {
  const [slots, setSlots] = useState<Omit<AvailabilitySlot, 'id'>[]>([])
  const [day, setDay] = useState(days[0])
  const [start, setStart] = useState('09:00')
  const [end, setEnd] = useState('12:00')
  const [formError, setFormError] = useState<string | null>(null)
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle')
  const [saveError, setSaveError] = useState<string | null>(null)

  const addSlot = () => {
    if (start >= end) {
      setFormError('End time must be after start time.')
      return
    }
    setFormError(null)
    setSlots((prev) => [...prev, { day, startTime: start, endTime: end }])
  }

  const removeSlot = (index: number) => {
    setSlots((prev) => prev.filter((_, i) => i !== index))
  }

  const handleSave = async () => {
    setSaveStatus('saving')
    setSaveError(null)
    try {
      const result = await updateVolunteerAvailability('current-volunteer', slots)
      if (result.error) throw new Error(result.error)
      setSaveStatus('saved')
    } catch (err) {
      setSaveStatus('error')
      setSaveError(
        err instanceof Error ? err.message : 'Could not save availability — backend not connected yet.',
      )
    }
  }

  return (
    <VolunteerLayout title="Availability">
      <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
        <Card>
          <h2 className="text-lg font-semibold text-forest-dark">Add a Time Slot</h2>
          <div className="mt-4 space-y-4">
            <Select label="Day" value={day} onChange={(e) => setDay(e.target.value)}>
              {days.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </Select>
            <div className="grid grid-cols-2 gap-3">
              <Select label="Start Time" value={start} onChange={(e) => setStart(e.target.value)}>
                {times.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </Select>
              <Select label="End Time" value={end} onChange={(e) => setEnd(e.target.value)}>
                {times.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </Select>
            </div>
            {formError && <p className="text-sm text-red-600">{formError}</p>}
            <Button fullWidth variant="outline" onClick={addSlot}>+ Add Slot</Button>
          </div>
        </Card>

        <Card>
          <h2 className="text-lg font-semibold text-forest-dark">Your Weekly Availability</h2>
          <div className="mt-4">
            {slots.length === 0 ? (
              <EmptyState icon="🗓️" title="No time slots added yet" description="Add slots on the left to build your weekly availability." />
            ) : (
              <ul className="space-y-3">
                {slots.map((s, i) => (
                  <li key={`${s.day}-${s.startTime}-${i}`} className="flex items-center justify-between rounded-xl border border-forest/10 bg-cream px-4 py-3">
                    <div>
                      <p className="text-sm font-semibold text-forest-dark">{s.day}</p>
                      <p className="text-xs text-ink/60">{s.startTime} – {s.endTime}</p>
                    </div>
                    <button onClick={() => removeSlot(i)} className="text-sm font-medium text-clay hover:underline">
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            )}

            {saveStatus === 'error' && (
              <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {saveError}
              </div>
            )}
            {saveStatus === 'saved' && (
              <div className="mt-4 rounded-xl border border-forest/20 bg-forest/5 px-4 py-3 text-sm text-forest-dark">
                Availability saved locally — will sync once the backend is connected.
              </div>
            )}

            <Button className="mt-6" fullWidth disabled={slots.length === 0} loading={saveStatus === 'saving'} onClick={handleSave}>
              Save Availability
            </Button>
          </div>
        </Card>
      </div>
    </VolunteerLayout>
  )
}
