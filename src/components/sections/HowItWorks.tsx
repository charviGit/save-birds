const steps = [
  { n: '01', title: 'Spot & Report', text: 'Find an injured bird? Submit a quick report with photos, location, and condition details.' },
  { n: '02', title: 'We Match a Volunteer', text: 'Our network instantly notifies the nearest trained volunteer who can respond.' },
  { n: '03', title: 'Rescue in Motion', text: 'The volunteer travels to the location, safely handles the bird, and begins first care.' },
  { n: '04', title: 'Recovery & Release', text: 'The bird receives veterinary care if needed, and is released back into the wild once healthy.' },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="section-pad bg-cream">
      <div className="container-page">
        <div className="max-w-2xl">
          <span className="eyebrow">Process</span>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">How It Works</h2>
          <p className="mt-5 text-ink/70">From the moment you see a bird in distress to the moment it flies free again.</p>
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <div key={s.n} className="relative">
              <p className="font-display text-5xl font-semibold text-forest/15">{s.n}</p>
              <h3 className="mt-3 text-lg font-semibold text-forest-dark">{s.title}</h3>
              <p className="mt-2 text-sm text-ink/65">{s.text}</p>
              {i < steps.length - 1 && (
                <div className="mt-6 hidden h-px w-full bg-forest/10 sm:block lg:hidden" aria-hidden />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
