export function About() {
  return (
    <section id="about" className="section-pad bg-cream">
      <div className="container-page grid gap-12 lg:grid-cols-2 lg:items-center">
        <div className="order-2 overflow-hidden rounded-xl2 shadow-soft lg:order-1">
          <img
            src="https://images.unsplash.com/photo-1520808663317-647b476a81b9?auto=format&fit=crop&w=1000&q=80"
            alt="Volunteer gently examining a small bird before release"
            className="h-[380px] w-full object-cover"
          />
        </div>
        <div className="order-1 lg:order-2">
          <span className="eyebrow">About Us</span>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
            A community built around one simple promise
          </h2>
          <p className="mt-5 text-ink/70">
            Save Birds started as a small group of bird-lovers responding to distress
            calls on weekends. Today we're a coordinated network of trained volunteers,
            veterinary partners, and everyday citizens — all working together so that no
            injured bird goes unnoticed.
          </p>
          <p className="mt-4 text-ink/70">
            We believe rescue should be fast, local, and free from red tape. That's why
            our platform is built to get a report from your hands to a volunteer's
            doorstep in minutes.
          </p>
          <ul className="mt-6 grid grid-cols-2 gap-4">
            {['Trained volunteers', 'Verified vet partners', '24/7 reporting', 'Community driven'].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm font-medium text-forest-dark">
                <span className="text-clay">●</span> {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
