import Spinner from './Spinner.jsx';

const VARIANTS = {
  primary:
    'bg-primary text-text hover:bg-primary-hover hover:shadow-glow hover:-translate-y-0.5 active:translate-y-0',
  secondary: 'border border-border bg-surface text-text hover:border-muted/50',
  ghost: 'text-muted hover:bg-surface hover:text-text',
  danger: 'bg-danger text-text hover:brightness-110 hover:-translate-y-0.5 active:translate-y-0',
};

export default function Button({
  children,
  variant = 'primary',
  type = 'button',
  loading = false,
  disabled = false,
  icon: Icon,
  className = '',
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-200 disabled:pointer-events-none disabled:opacity-60 ${VARIANTS[variant]} ${className}`}
      {...props}
    >
      {loading ? <Spinner size="sm" /> : Icon && <Icon className="size-4" aria-hidden="true" />}
      {children}
    </button>
  );
}
