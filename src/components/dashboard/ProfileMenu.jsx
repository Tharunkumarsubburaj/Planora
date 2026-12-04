import { ChevronDown, LogOut } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useAuth } from '../../hooks/useAuth.js';
import { formatTimestamp } from '../../utils/date.js';

const initials = (name) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => Array.from(part)[0].toUpperCase())
    .join('');

export default function ProfileMenu() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const handle = (event) => {
      const escaped = event.type === 'keydown' && event.key === 'Escape';
      const outside = event.type === 'pointerdown' && !rootRef.current.contains(event.target);
      if (escaped || outside) setOpen(false);
    };
    document.addEventListener('pointerdown', handle);
    document.addEventListener('keydown', handle);
    return () => {
      document.removeEventListener('pointerdown', handle);
      document.removeEventListener('keydown', handle);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
        aria-label="Profile menu"
        className="flex items-center gap-2 rounded-xl border border-border bg-card p-1.5 transition-colors hover:border-muted/50"
      >
        <span className="grid size-8 place-items-center rounded-lg bg-primary text-xs font-semibold">
          {initials(user.fullName)}
        </span>
        <ChevronDown
          className={`mr-1 size-4 text-muted transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>
      <div
        className={`absolute right-0 z-20 mt-2 w-64 max-w-[80vw] origin-top-right rounded-xl border border-border bg-surface p-2 shadow-card transition-all duration-200 ${
          open ? 'visible scale-100 opacity-100' : 'invisible scale-95 opacity-0'
        }`}
      >
        <div className="border-b border-border px-3 pt-2 pb-3">
          <p className="truncate text-sm font-semibold">{user.fullName}</p>
          <p className="truncate text-xs text-muted">{user.email}</p>
          <p className="mt-2 text-xs text-muted">Member since {formatTimestamp(user.createdAt)}</p>
        </div>
        <button
          type="button"
          onClick={logout}
          className="mt-1 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-muted hover:bg-danger/10 hover:text-danger"
        >
          <LogOut className="size-4" aria-hidden="true" />
          Logout
        </button>
      </div>
    </div>
  );
}
