import { Menu, Plus } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useAuth } from '../../hooks/useAuth.js';
import { useTaskActions } from '../../hooks/useTaskActions.js';
import { formatLongDate } from '../../utils/date.js';
import Button from '../common/Button.jsx';
import ProfileMenu from './ProfileMenu.jsx';

export default function DashboardHeader({ menuOpen, onMenu }) {
  const { user } = useAuth();
  const { openCreate, refresh } = useTaskActions();
  const [today, setToday] = useState(() => formatLongDate());
  const firstName = user.fullName.split(/\s+/)[0];

  // When the day changes in an open tab, update the date and overdue state.
  useEffect(() => {
    const timer = setInterval(() => {
      const next = formatLongDate();
      if (next !== today) {
        setToday(next);
        refresh();
      }
    }, 60000);
    return () => clearInterval(timer);
  }, [today, refresh]);

  return (
    <header className="sticky top-0 z-20 border-b border-border bg-background/85 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onMenu}
          className="rounded-xl border border-border p-2.5 text-muted hover:text-text lg:hidden"
          aria-label="Open navigation"
          aria-controls="sidebar"
          aria-expanded={menuOpen}
        >
          <Menu className="size-5" aria-hidden="true" />
        </button>
        <div className="min-w-0 flex-1">
          <p className="truncate font-display text-lg font-semibold sm:text-2xl">
            Welcome back, {firstName}
          </p>
          <p className="truncate text-xs text-muted sm:text-sm">{today}</p>
        </div>
        <Button icon={Plus} onClick={openCreate} aria-label="Add new task" className="max-sm:px-2.5">
          <span className="hidden sm:inline">Add New Task</span>
        </Button>
        <ProfileMenu />
      </div>
    </header>
  );
}
