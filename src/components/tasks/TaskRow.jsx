import { useCompletion } from '../../hooks/useCompletion.js';
import { formatTimestamp } from '../../utils/date.js';
import { CompleteButton, RowActions } from './TaskActions.jsx';
import { DueDate, PriorityBadge, StatusBadge } from './TaskMeta.jsx';

export default function TaskRow({ task }) {
  const { view, completed, busy, justCompleted, toggle } = useCompletion(task);

  return (
    <tr
      className={`border-t border-border transition-colors hover:bg-surface/60 ${justCompleted ? 'animate-complete' : ''}`}
    >
      <td className="py-4 pr-3 pl-5 align-top">
        <div className="flex gap-3">
          <CompleteButton task={task} completed={completed} busy={busy} onToggle={toggle} />
          <div className="min-w-0">
            <p
              className={`font-medium break-words transition-all duration-500 ${completed ? 'text-muted line-through' : ''}`}
            >
              {task.title}
            </p>
            <p className="mt-1 line-clamp-2 text-sm break-words text-muted">
              {task.description || 'No description'}
            </p>
          </div>
        </div>
      </td>
      <td className="px-3 py-4 align-top">
        <PriorityBadge priority={task.priority} />
      </td>
      <td className="px-3 py-4 align-top">
        <DueDate task={view} />
      </td>
      <td className="px-3 py-4 align-top">
        <StatusBadge status={view.status} />
      </td>
      <td className="px-3 py-4 align-top text-sm whitespace-nowrap text-muted">
        {formatTimestamp(task.createdAt)}
      </td>
      <td className="py-3 pr-4 pl-3 align-top">
        <RowActions task={task} />
      </td>
    </tr>
  );
}
