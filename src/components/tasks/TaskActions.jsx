import { Check, Circle, Pencil, Trash2 } from 'lucide-react';
import { useTaskActions } from '../../hooks/useTaskActions.js';

export function CompleteButton({ task, completed, busy, onToggle }) {
  const label = completed ? 'Mark as pending' : 'Mark as completed';
  return (
    <button
      type="button"
      onClick={onToggle}
      disabled={busy}
      aria-pressed={completed}
      aria-label={`${label}: ${task.title}`}
      title={label}
      className={`group/check grid size-7 shrink-0 place-items-center rounded-full border-2 transition-all duration-200 hover:scale-110 disabled:opacity-70 ${
        completed ? 'border-success bg-success text-black' : 'border-muted/50 hover:border-success'
      }`}
    >
      {completed ? (
        <Check className="size-4 animate-pop" strokeWidth={3} aria-hidden="true" />
      ) : (
        <Circle
          className="size-2.5 fill-success text-success opacity-0 transition-opacity group-hover/check:opacity-100"
          aria-hidden="true"
        />
      )}
    </button>
  );
}

export function RowActions({ task }) {
  const { openEdit, openDelete } = useTaskActions();
  const base = 'rounded-lg p-2 text-muted transition-all duration-200 hover:-translate-y-0.5';

  return (
    <div className="flex items-center justify-end gap-1">
      <button
        type="button"
        onClick={() => openEdit(task)}
        className={`${base} hover:bg-surface hover:text-text`}
        aria-label={`Edit task: ${task.title}`}
        title="Edit"
      >
        <Pencil className="size-4" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={() => openDelete(task)}
        className={`${base} hover:bg-danger/15 hover:text-danger`}
        aria-label={`Delete task: ${task.title}`}
        title="Delete"
      >
        <Trash2 className="size-4" aria-hidden="true" />
      </button>
    </div>
  );
}
