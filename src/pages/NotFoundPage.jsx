import { Compass } from 'lucide-react';
import { Link } from 'react-router-dom';
import EmptyState from '../components/common/EmptyState.jsx';

export default function NotFoundPage() {
  return (
    <main className="grid min-h-dvh place-items-center">
      <EmptyState
        icon={Compass}
        title="Page not found"
        message="The page you are looking for does not exist."
        action={
          <Link
            to="/"
            className="inline-block rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-primary-hover"
          >
            Back to dashboard
          </Link>
        }
      />
    </main>
  );
}
