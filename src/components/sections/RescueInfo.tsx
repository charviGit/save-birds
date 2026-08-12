const tips = [
  { title: 'Approach calmly', text: 'Keep noise and movement to a minimum. Sudden motion increases the bird\'s stress.' },
  { title: 'Use a towel or box', text: 'Gently cover the bird with a soft towel before placing it in a ventilated box.' },
  { title: 'Keep it warm & dark', text: 'A dark, quiet, warm space helps reduce shock while help is on the way.' },
  { title: "Don't offer food or water", text: 'Improper feeding can cause serious harm — leave care to trained volunteers.' },
]

export function RescueInfo() {
  return (
    <section id="bird-rescue-info" className="section-pad bg-sky/20">
      <div className="container-page grid gap-12 lg:grid-cols-2 lg:items-center">
        <div>
          <span className="eyebrow">Before Help Arrives</span>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Bird Rescue Information</h2>
          <p className="mt-5 text-ink/70">
            If you've found an injured bird, here's how to keep it safe until a volunteer
            reaches you.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {tips.map((t) => (
              <div key={t.title} className="rounded-2xl bg-white p-5 shadow-card">
                <h3 className="text-sm font-semibold text-forest-dark">{t.title}</h3>
                <p className="mt-1 text-sm text-ink/60">{t.text}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="overflow-hidden rounded-xl2 shadow-soft">
          <img
            src="https://images.unsplash.com/photo-1518709594023-6eab9bab7b23?auto=format&fit=crop&w=1000&q=80"
            alt="Close-up of a small songbird being carefully held"
            className="h-[420px] w-full object-cover"
          />
        </div>
      </div>
    </section>
  )
}
