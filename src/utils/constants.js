export const PAGE_SIZE = 8;

export const PRIORITY_OPTIONS = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
];

export const STATUS_OPTIONS = [
  { value: 'pending', label: 'Pending' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'completed', label: 'Completed' },
];

export const SORT_OPTIONS = [
  { value: 'created_at:desc', label: 'Newest first' },
  { value: 'created_at:asc', label: 'Oldest first' },
  { value: 'due_date:asc', label: 'Due date: soonest' },
  { value: 'due_date:desc', label: 'Due date: latest' },
];

export const PRIORITY_STYLES = {
  low: 'border-success/40 bg-success/10 text-success',
  medium: 'border-warning/40 bg-warning/10 text-warning',
  high: 'border-danger/40 bg-danger/10 text-danger',
};

export const STATUS_STYLES = {
  pending: 'border-muted/30 bg-muted/10 text-muted',
  in_progress: 'border-accent/40 bg-primary/25 text-accent',
  completed: 'border-success/40 bg-success/10 text-success',
};

export const labelFor = (options, value) =>
  options.find((option) => option.value === value)?.label ?? value;
