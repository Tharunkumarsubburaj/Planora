import { useCompletion } from '../../hooks/useCompletion.js';
import { formatTimestamp } from '../../utils/date.js';
import { CompleteButton, RowActions } from './TaskActions.jsx';
import { DueDate, PriorityBadge, StatusBadge } from './TaskMeta.jsx';

export default function TaskCard({ task }) {
  const { view, completed, busy, justCompleted, toggle } = useCompletion(task);

  return (
    <li
      className={`rounded-xl border bg-background p-4 transition-colors hover:border-muted/40 ${
        view.isOverdue ? 'border-danger/50' : 'border-border'
      } ${justCompleted ? 'animate-complete' : ''}`}
    >
      <div className="flex gap-3">
        <CompleteButton task={task} completed={completed} busy={busy} onToggle={toggle} />
        <div className="min-w-0 flex-1">
          <h3
            className={`font-medium break-words transition-all duration-500 ${completed ? 'text-muted line-through' : ''}`}
          >
            {task.title}
          </h3>
          <p className="mt-1 line-clamp-3 text-sm break-words text-muted">
            {task.description || 'No description'}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <PriorityBadge priority={task.priority} />
            <StatusBadge status={view.status} />
          </div>
        </div>
      </div>
      <div className="mt-4 flex items-end justify-between gap-3 border-t border-border pt-3">
        <div>
          <DueDate task={view} />
          <p className="mt-1 text-xs text-muted">Created {formatTimestamp(task.createdAt)}</p>
        </div>
        <RowActions task={task} />
      </div>
    </li>
  );
}
