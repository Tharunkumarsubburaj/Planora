import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth.js';
import FullPageLoader from './FullPageLoader.jsx';

/** Login and registration are hidden from signed-in users. */
export default function PublicOnlyRoute() {
  const { user, status } = useAuth();
  const location = useLocation();

  if (status === 'loading') return <FullPageLoader />;
  if (user) return <Navigate to={location.state?.from || '/'} replace />;
  return <Outlet />;
}
