import { useEffect, useState } from 'react';

/** Keeps an element mounted long enough to play its exit animation. */
export function usePresence(open, duration = 180) {
  const [mounted, setMounted] = useState(open);

  useEffect(() => {
    if (open) {
      setMounted(true);
      return undefined;
    }
    const timer = setTimeout(() => setMounted(false), duration);
    return () => clearTimeout(timer);
  }, [open, duration]);

  return open || mounted;
}
