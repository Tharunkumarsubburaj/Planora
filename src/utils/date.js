const pad = (value) => String(value).padStart(2, '0');

/** The user's local calendar date as YYYY-MM-DD. */
export function todayString(date = new Date()) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

const shortDate = new Intl.DateTimeFormat(undefined, {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
});

const longDate = new Intl.DateTimeFormat(undefined, {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

/** Formats a date-only string without any time zone conversion. */
export function formatDueDate(value) {
  if (!value) return 'No due date';
  const [year, month, day] = value.split('-').map(Number);
  return shortDate.format(new Date(year, month - 1, day));
}

export const formatTimestamp = (value) => (value ? shortDate.format(new Date(value)) : '');

export const formatLongDate = (date = new Date()) => longDate.format(date);
