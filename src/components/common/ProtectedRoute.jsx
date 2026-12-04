import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth.js';
import ErrorState from './ErrorState.jsx';
import FullPageLoader from './FullPageLoader.jsx';

export default function ProtectedRoute() {
  const { user, status, restoreSession } = useAuth();
  const location = useLocation();

  if (status === 'loading') return <FullPageLoader />;
  if (status === 'error') {
    return (
      <div className="grid min-h-dvh place-items-center">
        <ErrorState
          message="The server is not responding. Make sure the API and database are running."
          onRetry={restoreSession}
        />
      </div>
    );
  }
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  return <Outlet />;
}
