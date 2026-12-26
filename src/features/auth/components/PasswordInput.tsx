import { useState, type InputHTMLAttributes } from 'react';
import { Eye, EyeOff, Lock } from 'lucide-react';

interface PasswordInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: string;
  helperText?: string;
  error?: string;
  toggleAriaLabel?: string;
}

export function PasswordInput({
  label,
  helperText,
  error,
  toggleAriaLabel = 'password',
  className = '',
  ...props
}: PasswordInputProps) {
  const [visible, setVisible] = useState(false);

  return (
    <label className="flex flex-col gap-1.5">
      <span className="font-label text-label-md text-on-surface">{label}</span>
      <div className="relative flex items-center">
        <span
          className="absolute left-3.5 text-on-surface-variant pointer-events-none"
          aria-hidden="true"
        >
          <Lock className="w-4 h-4" />
        </span>
        <input
          {...props}
          type={visible ? 'text' : 'password'}
          className={`w-full rounded bg-surface border border-outline pl-10 pr-10 py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors duration-state-change ${className}`}
        />
        <button
          type="button"
          onClick={() => setVisible((prev) => !prev)}
          aria-label={visible ? `Hide ${toggleAriaLabel}` : `Show ${toggleAriaLabel}`}
          className="absolute right-3 text-on-surface-variant hover:text-on-surface"
        >
          {visible ? (
            <EyeOff className="w-4 h-4 cursor-pointer" aria-hidden="true" />
          ) : (
            <Eye className="w-4 h-4 cursor-pointer" aria-hidden="true" />
          )}
        </button>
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