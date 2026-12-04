import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import { toast } from 'react-toastify';
import { AUTH_EXPIRED_EVENT, getErrorMessage } from '../services/api.js';
import { authService } from '../services/authService.js';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  // 'loading' | 'ready' | 'error'
  const [status, setStatus] = useState('loading');

  // Restores the session from the HttpOnly cookie after a reload.
  const restoreSession = useCallback(async () => {
    setStatus('loading');
    try {
      setUser(await authService.me());
      setStatus('ready');
    } catch (error) {
      setUser(null);
      setStatus(error.response?.status === 401 ? 'ready' : 'error');
    }
  }, []);

  useEffect(() => {
    restoreSession();
  }, [restoreSession]);

  useEffect(() => {
    const handleExpired = () => {
      setUser(null);
      toast.info('Your session has ended. Please sign in again.', { toastId: 'session-expired' });
    };
    window.addEventListener(AUTH_EXPIRED_EVENT, handleExpired);
    return () => window.removeEventListener(AUTH_EXPIRED_EVENT, handleExpired);
  }, []);

  const login = useCallback(async (credentials) => {
    const response = await authService.login(credentials);
    setUser(response.data.user);
    return response;
  }, []);

  const logout = useCallback(async () => {
    try {
      const response = await authService.logout();
      setUser(null);
      toast.success(response.message);
    } catch (error) {
      // The cookie is still set, so do not pretend the user is signed out.
      toast.error(getErrorMessage(error));
    }
  }, []);

  const value = useMemo(
    () => ({ user, status, login, logout, restoreSession }),
    [user, status, login, logout, restoreSession],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
