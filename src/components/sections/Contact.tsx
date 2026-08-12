export function Contact() {
  return (
    <section className="section-pad bg-cream">
      <div className="container-page">
        <div className="rounded-2xl border border-forest/10 bg-white p-8 shadow-card sm:p-12">
          <div className="grid gap-8 sm:grid-cols-3">
            <div>
              <span className="text-2xl">📞</span>
              <h3 className="mt-3 text-sm font-semibold text-forest-dark">Emergency Helpline</h3>
              <p className="mt-1 text-ink/60">Available 24/7 for urgent rescues</p>
              <a href="tel:+91 8849811986" className="mt-2 inline-block font-semibold text-forest">+91 8849811986</a>
            </div>
            <div>
              <span className="text-2xl">✉️</span>
              <h3 className="mt-3 text-sm font-semibold text-forest-dark">Email Us</h3>
              <p className="mt-1 text-ink/60">For partnerships & general queries</p>
              <a href="mailto:UniversalSoftware@savebirds.org" className="mt-2 inline-block font-semibold text-forest">UniversalSoftware@savebirds.org</a>
            </div>
            <div>
              <span className="text-2xl">📍</span>
              <h3 className="mt-3 text-sm font-semibold text-forest-dark">Based In</h3>
              <p className="mt-1 text-ink/60">Serving Ahmedabad and surrounding regions</p>
              <p className="mt-2 font-semibold text-forest">Ahmedabad, Gujarat, India</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
