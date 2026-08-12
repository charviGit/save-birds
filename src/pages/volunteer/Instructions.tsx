import { VolunteerLayout } from '@/layouts/VolunteerLayout'
import { Card } from '@/components/ui'

const sections = [
  {
    title: '1. Before You Arrive',
    icon: '🎒',
    items: [
      'Bring gloves, a soft towel, and a ventilated carrier box.',
      'Call the reporter to confirm the bird is still at the location.',
      'Note the exact address and any landmarks from the report.',
    ],
  },
  {
    title: '2. Approaching the Bird',
    icon: '🕊️',
    items: [
      'Move slowly and keep your voice low to avoid added stress.',
      'Approach from behind when possible — birds startle at direct eye contact.',
      'Use the towel to gently cover the bird before lifting it into the carrier.',
    ],
  },
  {
    title: '3. Handling & Transport',
    icon: '🧤',
    items: [
      'Keep the carrier dark, warm, and away from loud noise during transport.',
      'Never offer food or water — this can cause serious harm.',
      'Handle wings and legs minimally; support the body fully.',
    ],
  },
  {
    title: '4. Handover & Follow-up',
    icon: '🏥',
    items: [
      'Transport the bird to the nearest partner vet or rescue center.',
      'Update the request status in the app once the bird is handed over.',
      'Log your hours and notes in your monthly report.',
    ],
  },
]

export default function VolunteerInstructions() {
  return (
    <VolunteerLayout title="Rescue Instructions">
      <div className="grid gap-6 sm:grid-cols-2">
        {sections.map((s) => (
          <Card key={s.title}>
            <div className="flex items-center gap-3">
              <span className="text-2xl">{s.icon}</span>
              <h2 className="text-lg font-semibold text-forest-dark">{s.title}</h2>
            </div>
            <ul className="mt-4 space-y-2 text-sm text-ink/70">
              {s.items.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="text-clay">●</span> {item}
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>

      <Card className="mt-6 border-clay/30 bg-clay/5">
        <h2 className="text-lg font-semibold text-clay">⚠️ When to Call for Backup</h2>
        <p className="mt-2 text-sm text-ink/70">
          If the bird is a large raptor, appears aggressive, or the situation feels unsafe,
          contact the emergency helpline before attempting a solo rescue: <strong>+91 8849811986</strong>.
        </p>
      </Card>
    </VolunteerLayout>
  )
}
