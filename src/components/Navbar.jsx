import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { Menu, X, Feather, Leaf } from 'lucide-react'
import useAuth from '../hooks/useAuth'

const links = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Detect', to: '/dashboard' },
  { label: 'Contact', to: '/about#contact' }
]

function Navbar() {
  const [open, setOpen] = useState(false)
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-emerald-200/80 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        <NavLink to="/" className="flex items-center gap-2 font-semibold text-emerald-800">
          <Leaf className="h-7 w-7 text-emerald-600" />
          <span className="text-xl">LeafLens AI</span>
        </NavLink>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm font-medium transition ${
                  isActive ? 'bg-emerald-100 text-emerald-800' : 'text-slate-600 hover:bg-emerald-50 hover:text-emerald-800'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          {user ? (
            <>
              <NavLink to="/history" className="rounded-full px-4 py-2 text-sm font-medium text-slate-600 hover:bg-emerald-50 hover:text-emerald-800">
                History
              </NavLink>
              <NavLink to="/profile" className="rounded-full px-4 py-2 text-sm font-medium text-slate-600 hover:bg-emerald-50 hover:text-emerald-800">
                Profile
              </NavLink>
              <button onClick={handleLogout} className="rounded-full bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-700">
                Logout
              </button>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <NavLink to="/login" className="rounded-full px-4 py-2 text-sm font-medium text-slate-600 hover:bg-emerald-50 hover:text-emerald-800">
                Login
              </NavLink>
              <NavLink to="/register" className="rounded-full bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-700">
                Register
              </NavLink>
            </div>
          )}
        </nav>

        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle mobile menu">
          {open ? <X className="h-6 w-6 text-emerald-700" /> : <Menu className="h-6 w-6 text-emerald-700" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-emerald-200 bg-white/95 px-5 py-4 md:hidden">
          <div className="flex flex-col gap-2">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className="rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-emerald-50"
              >
                {link.label}
              </NavLink>
            ))}
            {user ? (
              <>
                <NavLink to="/history" onClick={() => setOpen(false)} className="rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 hover:bg-emerald-50">
                  History
                </NavLink>
                <NavLink to="/profile" onClick={() => setOpen(false)} className="rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 hover:bg-emerald-50">
                  Profile
                </NavLink>
                <button onClick={handleLogout} className="rounded-2xl bg-emerald-600 px-4 py-3 text-sm font-medium text-white hover:bg-emerald-700">
                  Logout
                </button>
              </>
            ) : (
              <>
                <NavLink to="/login" onClick={() => setOpen(false)} className="rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 hover:bg-emerald-50">
                  Login
                </NavLink>
                <NavLink to="/register" onClick={() => setOpen(false)} className="rounded-2xl bg-emerald-600 px-4 py-3 text-sm font-medium text-white hover:bg-emerald-700">
                  Register
                </NavLink>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
