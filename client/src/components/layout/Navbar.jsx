import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, X, Droplet, Bell, LogOut, User as UserIcon, ChevronDown } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useNotificationStore } from '../../store/notificationStore';
import { authService } from '../../services/authService';
import { initials } from '../../utils/helpers';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/donate-blood', label: 'Donate Blood' },
  { to: '/receive-blood', label: 'Receive Blood' },
  { to: '/contact', label: 'Contact Us' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const unreadCount = useNotificationStore((s) => s.unreadCount);
  const navigate = useNavigate();

  const dashboardPath = user?.role === 'ADMIN' ? '/admin/dashboard'
    : user?.role === 'BLOOD_STAFF' ? '/blood-staff/dashboard'
    : user?.role === 'HOSPITAL_STAFF' ? '/hospital-staff/dashboard'
    : '/dashboard';

  async function handleLogout() {
    try { await authService.logout(); } catch { /* clear client state regardless */ }
    logout();
    navigate('/');
  }

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-500 text-white">
            <Droplet className="h-5 w-5" fill="currentColor" />
          </span>
          <span className="font-display text-xl font-extrabold tracking-tight text-brand-600">
            MediSync <span className="text-ink">Care</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${isActive ? 'text-brand-600' : 'text-ink/70 hover:text-ink'}`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <button onClick={() => navigate('/emergency')} className="text-sm font-medium text-ink/70 hover:text-ink">
            Menu
          </button>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          {isAuthenticated ? (
            <>
              <button onClick={() => navigate('/notifications')} className="relative rounded-full p-2 text-ink/60 hover:bg-slate-100">
                <Bell className="h-5 w-5" />
                {unreadCount > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-brand-500 text-[10px] font-bold text-white">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                )}
              </button>
              <div className="relative">
                <button onClick={() => setMenuOpen((v) => !v)} className="flex items-center gap-2 rounded-full border border-slate-200 py-1 pl-1 pr-3 hover:bg-slate-50">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-100 text-xs font-bold text-brand-700">
                    {initials(user?.name)}
                  </span>
                  <span className="text-sm font-medium">{user?.name?.split(' ')[0]}</span>
                  <ChevronDown className="h-4 w-4 text-slate-400" />
                </button>
                {menuOpen && (
                  <div className="absolute right-0 mt-2 w-48 rounded-xl border border-slate-100 bg-white py-1.5 shadow-card" onMouseLeave={() => setMenuOpen(false)}>
                    <Link to={dashboardPath} className="flex items-center gap-2 px-4 py-2 text-sm text-ink hover:bg-slate-50">
                      <UserIcon className="h-4 w-4" /> Dashboard
                    </Link>
                    <button onClick={handleLogout} className="flex w-full items-center gap-2 px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50">
                      <LogOut className="h-4 w-4" /> Log Out
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <Link to="/login" className="rounded-full border border-brand-200 px-5 py-2 text-sm font-semibold text-brand-600 hover:bg-brand-50">
                Log In
              </Link>
              <Link to="/register" className="rounded-full bg-brand-500 px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-brand-600">
                Sign Up
              </Link>
            </>
          )}
        </div>

        <button className="lg:hidden" onClick={() => setOpen((v) => !v)}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-100 bg-white px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <Link key={link.to} to={link.to} onClick={() => setOpen(false)} className="text-sm font-medium text-ink/80">
                {link.label}
              </Link>
            ))}
            <hr className="border-slate-100" />
            {isAuthenticated ? (
              <>
                <Link to={dashboardPath} onClick={() => setOpen(false)} className="text-sm font-semibold text-brand-600">Dashboard</Link>
                <button onClick={handleLogout} className="text-left text-sm font-semibold text-red-600">Log Out</button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setOpen(false)} className="text-sm font-semibold text-brand-600">Log In</Link>
                <Link to="/register" onClick={() => setOpen(false)} className="text-sm font-semibold text-brand-600">Sign Up</Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
