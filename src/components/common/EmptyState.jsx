export default function EmptyState({ icon: Icon, title, message, action }) {
  return (
    <div className="flex animate-rise flex-col items-center px-6 py-16 text-center">
      <span className="grid size-16 place-items-center rounded-2xl border border-border bg-surface text-accent">
        <Icon className="size-7" aria-hidden="true" />
      </span>
      <h3 className="mt-5 font-display text-xl font-semibold">{title}</h3>
      <p className="mt-2 max-w-sm text-sm text-muted">{message}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
