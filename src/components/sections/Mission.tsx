const pillars = [
  {
    icon: '🩹',
    title: 'Rapid Response',
    text: 'Every report is routed to the nearest available volunteer within minutes of submission.',
  },
  {
    icon: '🌿',
    title: 'Ethical Care',
    text: 'All rescues follow humane handling practices and connect with licensed veterinary support.',
  },
  {
    icon: '📚',
    title: 'Public Education',
    text: 'We teach communities how to safely help injured birds before help arrives.',
  },
]

export function Mission() {
  return (
    <section id="mission" className="section-pad bg-forest/[0.04]">
      <div className="container-page">
        <div className="max-w-2xl">
          <span className="eyebrow">Our Mission</span>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
            Protecting local bird populations, one rescue at a time
          </h2>
          <p className="mt-5 text-ink/70">
            We exist to reduce preventable bird deaths caused by injury, entanglement,
            and displacement — by making rescue accessible to anyone who spots a bird in
            need.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {pillars.map((p) => (
            <div key={p.title} className="rounded-2xl border border-forest/10 bg-white p-8 shadow-card">
              <span className="text-3xl">{p.icon}</span>
              <h3 className="mt-4 text-xl font-semibold text-forest-dark">{p.title}</h3>
              <p className="mt-2 text-sm text-ink/65">{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
