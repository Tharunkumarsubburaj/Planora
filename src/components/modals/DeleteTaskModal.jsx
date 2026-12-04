import { useState } from 'react';
import { toast } from 'react-toastify';
import { getErrorMessage } from '../../services/api.js';
import { taskService } from '../../services/taskService.js';
import ConfirmModal from './ConfirmModal.jsx';

export default function DeleteTaskModal({ open, task, onClose, onDeleted }) {
  const [deleting, setDeleting] = useState(false);

  const handleConfirm = async () => {
    setDeleting(true);
    try {
      const response = await taskService.remove(task.id);
      toast.success(response.message);
      onDeleted();
      onClose();
    } catch (error) {
      toast.error(getErrorMessage(error));
      if (error.response?.status === 404) {
        onDeleted();
        onClose();
      }
    } finally {
      setDeleting(false);
    }
  };

  return (
    <ConfirmModal
      open={open}
      title="Delete task?"
      message={`"${task?.title ?? ''}" will be permanently removed. This cannot be undone.`}
      confirmLabel="Delete task"
      loading={deleting}
      onConfirm={handleConfirm}
      onClose={onClose}
    />
  );
}
