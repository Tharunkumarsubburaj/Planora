import { useId } from 'react';

/** Label, control and error message. `as` may be input, textarea or select. */
export default function FormField({
  label,
  error,
  as: Control = 'input',
  className = '',
  trailing,
  children,
  ...props
}) {
  const id = useId();

  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-text">
        {label}
      </label>
      <div className="relative">
        <Control
          id={id}
          className={`field ${error ? 'field-invalid' : ''} ${trailing ? 'pr-11' : ''}`}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          {...props}
        >
          {children}
        </Control>
        {trailing}
      </div>
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 animate-fade-in text-xs text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
