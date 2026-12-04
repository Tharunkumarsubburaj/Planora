import { CalendarClock, CalendarDays } from 'lucide-react';
import {
  labelFor,
  PRIORITY_OPTIONS,
  PRIORITY_STYLES,
  STATUS_OPTIONS,
  STATUS_STYLES,
} from '../../utils/constants.js';
import { formatDueDate } from '../../utils/date.js';
import Badge from '../common/Badge.jsx';

export const PriorityBadge = ({ priority }) => (
  <Badge className={PRIORITY_STYLES[priority]}>{labelFor(PRIORITY_OPTIONS, priority)}</Badge>
);

export const StatusBadge = ({ status }) => (
  <Badge className={STATUS_STYLES[status]}>{labelFor(STATUS_OPTIONS, status)}</Badge>
);

export function DueDate({ task }) {
  const Icon = task.isOverdue ? CalendarClock : CalendarDays;
  return (
    <span
      className={`inline-flex flex-col gap-0.5 text-sm ${task.isOverdue ? 'text-danger' : 'text-muted'}`}
    >
      <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
        <Icon className="size-3.5" aria-hidden="true" />
        {formatDueDate(task.dueDate)}
      </span>
      {task.isOverdue && <span className="text-xs font-semibold">Overdue</span>}
    </span>
  );
}
