import { useEffect, useRef, useState } from 'react';
import { useTaskActions } from './useTaskActions.js';

const ANIMATION_MS = 600;

/** Saves a completion toggle and lets its animation finish before reloading. */
export function useCompletion(task) {
  const { toggleComplete, refresh } = useTaskActions();
  const [busy, setBusy] = useState(false);
  const [override, setOverride] = useState(null);
  const timer = useRef(null);

  // Fresh data from the server replaces the temporary state.
  useEffect(() => {
    setOverride(null);
    setBusy(false);
  }, [task]);

  // If the row disappears first (page change), still tell the app to reload.
  const pending = useRef(false);
  useEffect(
    () => () => {
      clearTimeout(timer.current);
      if (pending.current) refresh();
    },
    [refresh],
  );

  const toggle = async () => {
    setBusy(true);
    const next = task.status !== 'completed';
    if (await toggleComplete(task)) {
      setOverride(next);
      pending.current = true;
      timer.current = setTimeout(() => {
        pending.current = false;
        refresh();
      }, ANIMATION_MS);
    } else {
      setBusy(false);
    }
  };

  const completed = override ?? task.status === 'completed';
  const status = override === null ? task.status : override ? 'completed' : 'pending';
  const view = { ...task, status, isOverdue: !completed && task.isOverdue };

  return { view, completed, busy, justCompleted: override === true, toggle };
}
