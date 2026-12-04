import axios from 'axios';

export const AUTH_EXPIRED_EVENT = 'auth:expired';

const baseURL = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/+$/, '');

// The JWT lives in an HttpOnly cookie, so JavaScript never reads or stores it.
export const api = axios.create({
  baseURL: `${baseURL}/api`,
  withCredentials: true,
  timeout: 15000,
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const url = error.config?.url ?? '';
    if (error.response?.status === 401 && !url.startsWith('/auth/')) {
      window.dispatchEvent(new Event(AUTH_EXPIRED_EVENT));
    }
    return Promise.reject(error);
  },
);

export function getErrorMessage(error) {
  if (error?.response?.data?.message) return error.response.data.message;
  if (error?.request) return 'Cannot reach the server. Check that the API is running.';
  return 'Something went wrong. Please try again.';
}

export const getFieldErrors = (error) => error?.response?.data?.errors ?? {};
