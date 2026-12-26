import type { InputHTMLAttributes, ReactNode } from 'react';

interface AuthInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  icon: ReactNode;
  helperText?: string;
  error?: string;
}

export function AuthInput({
  label,
  icon,
  helperText,
  error,
  className = '',
  ...props
}: AuthInputProps) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="font-label text-label-md text-on-surface">{label}</span>
      <div className="relative flex items-center">
        <span
          className="absolute left-3.5 text-on-surface-variant pointer-events-none"
          aria-hidden="true"
        >
          {icon}
        </span>
        <input
          {...props}
          className={`w-full rounded bg-surface border border-outline pl-10 pr-3.5 py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors duration-state-change ${className}`}
        />
      </div>
      {helperText && !error && (
        <span className="font-body text-body-sm text-on-surface-variant">
          {helperText}
        </span>
      )}
      {error && (
        <span role="alert" className="font-body text-body-sm text-on-danger-container">
          {error}
        </span>
      )}
    </label>
  );
}