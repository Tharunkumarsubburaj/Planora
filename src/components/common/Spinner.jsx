const SIZES = { sm: 'size-4 border-2', md: 'size-8 border-[3px]' };

export default function Spinner({ size = 'md', label = 'Loading' }) {
  return (
    <span role="status" className="inline-flex">
      <span
        className={`animate-spin rounded-full border-current/25 border-t-current ${SIZES[size]}`}
      />
      <span className="sr-only">{label}</span>
    </span>
  );
}
