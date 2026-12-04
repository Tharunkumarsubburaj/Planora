import { TriangleAlert } from 'lucide-react';
import Button from '../common/Button.jsx';
import Modal from './Modal.jsx';

export default function ConfirmModal({
  open,
  title,
  message,
  confirmLabel = 'Confirm',
  loading = false,
  onConfirm,
  onClose,
}) {
  return (
    <Modal open={open} onClose={onClose} busy={loading} title={title} size="max-w-md">
      <div className="flex gap-4">
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-danger/15 text-danger">
          <TriangleAlert className="size-5" aria-hidden="true" />
        </span>
        <p className="min-w-0 break-words text-sm leading-6 text-muted">{message}</p>
      </div>
      <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <Button variant="secondary" onClick={onClose} disabled={loading} data-autofocus>
          Cancel
        </Button>
        <Button variant="danger" onClick={onConfirm} loading={loading}>
          {confirmLabel}
        </Button>
      </div>
    </Modal>
  );
}
