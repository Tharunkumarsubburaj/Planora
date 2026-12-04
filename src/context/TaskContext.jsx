import { createContext, useCallback, useMemo, useState } from 'react';
import { toast } from 'react-toastify';
import DeleteTaskModal from '../components/modals/DeleteTaskModal.jsx';
import TaskModal from '../components/modals/TaskModal.jsx';
import { getErrorMessage } from '../services/api.js';
import { taskService } from '../services/taskService.js';

export const TaskContext = createContext(null);

/**
 * Owns the task dialogs and mutations. `version` increases after every change so
 * that lists and statistics reload from the database.
 */
export function TaskProvider({ children }) {
  const [version, setVersion] = useState(0);
  const [editor, setEditor] = useState({ open: false, task: null, session: 0 });
  const [deletion, setDeletion] = useState({ open: false, task: null });

  const refresh = useCallback(() => setVersion((current) => current + 1), []);

  const openCreate = useCallback(() => {
    setEditor((current) => ({ open: true, task: null, session: current.session + 1 }));
  }, []);

  const openEdit = useCallback(
    async (task) => {
      try {
        // Load the latest copy in case it changed in another tab.
        const latest = await taskService.getById(task.id);
        setEditor((current) => ({ open: true, task: latest, session: current.session + 1 }));
      } catch (error) {
        toast.error(getErrorMessage(error));
        refresh();
      }
    },
    [refresh],
  );

  const openDelete = useCallback((task) => setDeletion({ open: true, task }), []);
  const closeEditor = useCallback(() => setEditor((c) => ({ ...c, open: false })), []);
  const closeDelete = useCallback(() => setDeletion((c) => ({ ...c, open: false })), []);

  const toggleComplete = useCallback(
    async (task) => {
      const next = task.status === 'completed' ? 'pending' : 'completed';
      try {
        await taskService.updateStatus(task.id, next);
        toast.success(next === 'completed' ? 'Task completed.' : 'Task moved back to pending.');
        return true;
      } catch (error) {
        toast.error(getErrorMessage(error));
        refresh();
        return false;
      }
    },
    [refresh],
  );

  const value = useMemo(
    () => ({ version, refresh, openCreate, openEdit, openDelete, toggleComplete }),
    [version, refresh, openCreate, openEdit, openDelete, toggleComplete],
  );

  return (
    <TaskContext.Provider value={value}>
      {children}
      <TaskModal
        key={editor.session}
        open={editor.open}
        task={editor.task}
        onClose={closeEditor}
        onSaved={refresh}
      />
      <DeleteTaskModal
        open={deletion.open}
        task={deletion.task}
        onClose={closeDelete}
        onDeleted={refresh}
      />
    </TaskContext.Provider>
  );
}
