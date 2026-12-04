import { useState } from 'react';
import { toast } from 'react-toastify';
import { getErrorMessage, getFieldErrors } from '../../services/api.js';
import { taskService } from '../../services/taskService.js';
import TaskForm from '../tasks/TaskForm.jsx';
import Modal from './Modal.jsx';

/** One dialog for both creating (task = null) and editing a task. */
export default function TaskModal({ open, task, onClose, onSaved }) {
  const [saving, setSaving] = useState(false);
  const [serverErrors, setServerErrors] = useState({});
  const isEdit = Boolean(task);

  const handleSubmit = async (values) => {
    setSaving(true);
    setServerErrors({});
    try {
      const response = isEdit
        ? await taskService.update(task.id, values)
        : await taskService.create(values);
      toast.success(response.message);
      onSaved();
      onClose();
    } catch (error) {
      setServerErrors(getFieldErrors(error));
      toast.error(getErrorMessage(error));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal open={open} onClose={onClose} busy={saving} title={isEdit ? 'Edit task' : 'Add new task'}>
      <TaskForm
        initialTask={task}
        serverErrors={serverErrors}
        saving={saving}
        submitLabel={isEdit ? 'Save changes' : 'Create task'}
        onSubmit={handleSubmit}
        onCancel={onClose}
      />
    </Modal>
  );
}
