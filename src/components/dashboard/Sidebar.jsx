import { CircleCheckBig, Clock3, LayoutDashboard, ListTodo, LogOut, X } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth.js';
import Logo from '../common/Logo.jsx';

const LINKS = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/tasks', label: 'My Tasks', icon: ListTodo },
  { to: '/tasks/completed', label: 'Completed Tasks', icon: CircleCheckBig },
  { to: '/tasks/pending', label: 'Pending Tasks', icon: Clock3 },
];

/** Fixed on desktop, sliding drawer on smaller screens. */
export default function Sidebar({ open, desktop, onClose }) {
  const { logout } = useAuth();
  const hidden = !desktop && !open;

  return (
    <>
      <div
        className={`fixed inset-0 z-30 bg-overlay backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        id="sidebar"
        inert={hidden}
        className={`fixed inset-y-0 left-0 z-40 flex w-72 max-w-[85vw] flex-col border-r border-border bg-card transition-transform duration-300 ease-out lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-5 py-6">
          <Logo />
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-muted hover:bg-surface hover:text-text lg:hidden"
            aria-label="Close navigation"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
        <nav aria-label="Main" className="flex-1 space-y-1.5 overflow-y-auto px-3">
          {LINKS.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-primary text-text shadow-glow'
                    : 'text-muted hover:translate-x-1 hover:bg-surface hover:text-text'
                }`
              }
            >
              <Icon className="size-5" aria-hidden="true" />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="border-t border-border p-3">
          <button
            type="button"
            onClick={logout}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-muted transition-colors hover:bg-danger/10 hover:text-danger"
          >
            <LogOut className="size-5" aria-hidden="true" />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}
