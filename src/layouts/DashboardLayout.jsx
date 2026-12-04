import { useCallback, useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import DashboardHeader from '../components/dashboard/DashboardHeader.jsx';
import Sidebar from '../components/dashboard/Sidebar.jsx';
import { TaskProvider } from '../context/TaskContext.jsx';
import { useMediaQuery } from '../hooks/useMediaQuery.js';

export default function DashboardLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const desktop = useMediaQuery('(min-width: 64rem)');
  const { pathname } = useLocation();
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    closeMenu();
    window.scrollTo(0, 0);
  }, [pathname, desktop, closeMenu]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const handleKey = (event) => event.key === 'Escape' && closeMenu();
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [menuOpen, closeMenu]);

  return (
    <TaskProvider>
      <Sidebar open={menuOpen} desktop={desktop} onClose={closeMenu} />
      <div className="min-h-dvh lg:pl-72" inert={menuOpen && !desktop}>
        <DashboardHeader menuOpen={menuOpen} onMenu={() => setMenuOpen(true)} />
        <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <div key={pathname} className="animate-page space-y-6">
            <Outlet />
          </div>
        </main>
      </div>
    </TaskProvider>
  );
}
