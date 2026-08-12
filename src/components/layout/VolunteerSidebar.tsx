import { NavLink, useNavigate } from 'react-router-dom'

const navItems = [
  { to: '/volunteer', label: 'Dashboard', icon: '📊', end: true },
  { to: '/volunteer/requests', label: 'Available Requests', icon: '🐦' },
  { to: '/volunteer/availability', label: 'Availability', icon: '🗓️' },
  { to: '/volunteer/instructions', label: 'Rescue Instructions', icon: '📋' },
  { to: '/volunteer/reports', label: 'Monthly Report', icon: '📈' },
]

export function VolunteerSidebar() {
  const navigate = useNavigate()
  return (
    <aside className="flex h-full w-64 shrink-0 flex-col border-r border-forest/10 bg-white">
      <div className="border-b border-forest/10 px-6 py-6">
        <p className="font-display text-lg font-semibold text-forest-dark">🕊️ Save Birds</p>
        <p className="text-xs font-medium uppercase tracking-wide text-clay">Volunteer Portal</p>
      </div>
      <nav className="flex-1 space-y-1 px-3 py-6">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                isActive ? 'bg-forest text-cream' : 'text-ink/70 hover:bg-forest/10'
              }`
            }
          >
            <span aria-hidden>{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className="border-t border-forest/10 p-4">
        <button
          onClick={() => navigate('/login/volunteer')}
          className="w-full rounded-xl px-4 py-3 text-left text-sm font-semibold text-clay hover:bg-clay/10"
        >
          ↩ Log out
        </button>
      </div>
    </aside>
  )
}
