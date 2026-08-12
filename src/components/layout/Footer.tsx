import { Link } from 'react-router-dom'

export function Footer() {
  return (
    <footer id="contact" className="bg-forest-dark text-cream/90">
      <div className="container-page grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="flex items-center gap-2 font-display text-xl font-semibold text-cream">
            <span aria-hidden>🕊️</span> Save Birds
          </p>
          <p className="mt-3 max-w-xs text-sm text-cream/60">
            A community-powered rescue network connecting injured birds with trained volunteers, fast.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-cream/50">Get Involved</h4>
          <ul className="mt-4 space-y-2 text-sm text-cream/70">
            <li><Link to="/report" className="hover:text-cream">Report a Bird</Link></li>
            <li><Link to="/login/volunteer" className="hover:text-cream">Become a Volunteer</Link></li>
            <li><Link to="/login/admin" className="hover:text-cream">Admin Login</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-cream/50">Resources</h4>
          <ul className="mt-4 space-y-2 text-sm text-cream/70">
            <li><a href="#how-it-works" className="hover:text-cream">How It Works</a></li>
            <li><a href="#bird-rescue-info" className="hover:text-cream">Rescue Guide</a></li>
            <li><a href="#mission" className="hover:text-cream">Our Mission</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-cream/50">Contact</h4>
          <ul className="mt-4 space-y-2 text-sm text-cream/70">
            <li>Emergency Helpline: <a href="tel:+91 9898020483" className="hover:text-cream">+91 8849811986</a></li>
            <li><a href="mailto:UniversalSoftware@savebirds.org" className="hover:text-cream">UniversalSoftware@savebirds.org</a></li>
            <li>Ahmedabad, Gujarat, India</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-cream/10 py-6 text-center text-xs text-cream/50">
        © {new Date().getFullYear()} Save Birds. Built with care for every wing that needs one.
      </div>
    </footer>
  )
}
