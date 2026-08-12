import { LinkButton } from '@/components/ui'

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-forest-dark text-cream">
      <div className="absolute inset-0 bg-feather-pattern opacity-30" />
      <div
        className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-clay/20 blur-3xl"
        aria-hidden
      />
      <div className="container-page relative grid gap-12 py-20 sm:py-28 lg:grid-cols-2 lg:items-center">
        <div>
          <span className="eyebrow text-sky-light">Wildlife Rescue Network</span>
          <h1 className="mt-4 text-4xl font-semibold leading-[1.1] sm:text-5xl lg:text-6xl">
            Every bird deserves a second chance to fly.
          </h1>
          <p className="mt-6 max-w-lg text-lg text-cream/75">
            Save Birds connects people who find injured or distressed birds with a
            trained volunteer network — fast reporting, faster rescue, real recovery.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <LinkButton to="/report" variant="secondary" size="lg">
              🚨 Report Injured Bird
            </LinkButton>
            <a
              href="#how-it-works"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-cream/30 px-8 py-4 text-lg font-semibold text-cream transition-colors hover:border-cream hover:bg-cream/10"
            >
              See How It Works
            </a>
          </div>
          <div className="mt-12 flex flex-wrap gap-8">
            <Stat value="1,200+" label="Birds Rescued" />
            <Stat value="340+" label="Active Volunteers" />
            <Stat value="< 30 min" label="Avg. Response Time" />
          </div>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-xl2 shadow-soft">
            <img
              src="https://images.unsplash.com/photo-1444464666168-49d633b86797?auto=format&fit=crop&w=1200&q=80"
              alt="A rescued bird of prey resting safely in a volunteer's gloved hands"
              className="h-[420px] w-full object-cover sm:h-[480px]"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 hidden rounded-2xl bg-cream px-6 py-4 shadow-soft sm:block">
            <p className="text-sm font-semibold text-forest-dark">🕊️ Live Network</p>
            <p className="text-xs text-ink/60">Volunteers on standby near you</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p className="font-display text-2xl font-semibold text-sky-light">{value}</p>
      <p className="text-sm text-cream/60">{label}</p>
    </div>
  )
}
