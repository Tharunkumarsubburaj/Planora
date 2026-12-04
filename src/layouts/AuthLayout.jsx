import { CalendarClock, ListFilter, ShieldCheck } from 'lucide-react';
import { Outlet, useLocation } from 'react-router-dom';
import Logo from '../components/common/Logo.jsx';

const HIGHLIGHTS = [
  { icon: ShieldCheck, text: 'A private workspace that only you can open' },
  { icon: CalendarClock, text: 'Due dates tracked, overdue work flagged' },
  { icon: ListFilter, text: 'Search, filter and sort in seconds' },
];

export default function AuthLayout() {
  const { pathname } = useLocation();

  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      <aside className="relative hidden flex-col justify-between overflow-hidden border-r border-border bg-linear-to-br from-primary via-primary/40 to-background p-12 lg:flex xl:p-16">
        <Logo />
        <div>
          <h2 className="max-w-md font-display text-5xl leading-tight font-semibold">
            Clarity for the work that matters.
          </h2>
          <ul className="mt-10 space-y-4">
            {HIGHLIGHTS.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-4">
                <span className="grid size-11 place-items-center rounded-xl border border-text/15 bg-black/30">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </div>
        <p className="text-sm text-text/60">Plan it. Do it. Cross it off.</p>
      </aside>
      <main className="flex flex-col items-center justify-center px-4 py-10 sm:px-8">
        <div className="mb-8 lg:hidden">
          <Logo />
        </div>
        <div key={pathname} className="card w-full max-w-md animate-page p-6 sm:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
