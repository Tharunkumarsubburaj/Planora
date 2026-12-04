import { useEffect, useRef, useState } from 'react';
import { getErrorMessage } from '../services/api.js';

/**
 * Runs `request(signal)` whenever `key` changes. Previous data stays visible
 * while reloading, and responses from outdated requests are ignored.
 */
export function useFetch(request, key) {
  const [state, setState] = useState({ data: null, error: '', loading: true, key: null });
  const requestRef = useRef(request);
  requestRef.current = request;

  useEffect(() => {
    const controller = new AbortController();
    setState((current) => ({ ...current, loading: true, error: '' }));

    requestRef
      .current(controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) setState({ data, error: '', loading: false, key });
      })
      .catch((error) => {
        if (!controller.signal.aborted) {
          setState((current) => ({
            ...current,
            error: getErrorMessage(error),
            loading: false,
          }));
        }
      });

    return () => controller.abort();
  }, [key]);

  return state;
}
