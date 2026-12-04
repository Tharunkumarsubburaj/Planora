export default function StatCard({ label, value, icon: Icon, tone, note, delay }) {
  return (
    <article
      className="card group animate-rise p-5 transition-[translate,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-glow"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-sm font-medium text-muted">{label}</h3>
        <span
          className={`grid size-11 place-items-center rounded-xl transition-transform duration-300 group-hover:scale-110 ${tone}`}
        >
          <Icon className="size-5" aria-hidden="true" />
        </span>
      </div>
      <p className="mt-2 font-display text-4xl font-semibold tabular-nums">{value ?? '—'}</p>
      <p className="mt-1 text-xs text-muted">{note}</p>
    </article>
  );
}
