import { LinkButton } from '@/components/ui'

export function VolunteerCTA() {
  return (
    <section id="volunteer" className="section-pad bg-forest text-cream">
      <div className="container-page grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <span className="eyebrow text-clay-light">Join The Network</span>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
            Become a rescue volunteer
          </h2>
          <p className="mt-5 max-w-xl text-cream/75">
            No prior experience needed — we provide training, guidance, and a supportive
            community. All we ask is a few hours of your time and a willingness to help.
          </p>
          <ul className="mt-6 space-y-2 text-sm text-cream/80">
            <li>✓ Flexible availability — pick your own time slots</li>
            <li>✓ Step-by-step rescue instructions for every case</li>
            <li>✓ Direct support from our veterinary partners</li>
          </ul>
        </div>
        <div className="flex flex-col items-start gap-4 rounded-2xl bg-cream/10 p-8 backdrop-blur">
          <p className="font-display text-2xl">Ready when you are.</p>
          <LinkButton to="/login/volunteer" variant="secondary" size="lg" fullWidth>
            Volunteer Login / Register
          </LinkButton>
          <p className="text-xs text-cream/60">
            Already registered through our admin team? Sign in to view live requests.
          </p>
        </div>
      </div>
    </section>
  )
}
