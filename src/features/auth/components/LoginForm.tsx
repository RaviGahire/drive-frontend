import { useState, type FormEvent } from 'react';
import { Mail } from 'lucide-react';
import { AuthInput } from './AuthInput';
import { PasswordInput } from './PasswordInput';
import { Link } from 'react-router-dom';

export interface LoginFormValues {
  email: string;
  password: string;
  rememberMe: boolean;
}

interface LoginFormProps {
  onSubmit?: (values: LoginFormValues) => void | Promise<void>;
  onForgotPassword?: () => void;
  isSubmitting?: boolean;
  onValuesChange?: () => void;
}

export function LoginForm({
  onSubmit,
  onForgotPassword,
  isSubmitting = false,
  onValuesChange,
}: LoginFormProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;
    void onSubmit?.({ email, password, rememberMe });
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <AuthInput
        label="Email"
        type="email"
        inputMode="email"
        placeholder="ravi@cloudnest.io"
        value={email}
        onChange={(e) => {
          onValuesChange?.();
          setEmail(e.target.value);
        }}
        icon={<Mail className="w-4 h-4" />}
        required
      />

      <PasswordInput
        label="Password"
        placeholder="Enter your password"
        autoComplete="current-password"
        value={password}
        onChange={(e) => {
          onValuesChange?.();
          setPassword(e.target.value);
        }}
        toggleAriaLabel="password"
        required
      />

      <div className="flex items-center justify-between gap-2">
        <label className="inline-flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={rememberMe}
            onChange={(e) => {
              onValuesChange?.();
              setRememberMe(e.target.checked);
            }}
            className="rounded-sm border-outline-strong text-primary focus:ring-primary"
          />
          <span className="font-body text-body-sm text-on-surface-variant">
            Remember me
          </span>
        </label>

        {onForgotPassword ? (
          <button
            type="button"
            onClick={onForgotPassword}
            className="font-label text-label-md text-on-primary-container hover:underline cursor-pointer"
          >
            Forgot password?
          </button>
        ) : (
          <Link
            to="/forgot-password"
            className="font-label text-label-md text-on-primary-container hover:underline cursor-pointer"
          >
            Forgot password?
          </Link>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        aria-busy={isSubmitting}
        className="cursor-pointer disabled:cursor-not-allowed disabled:opacity-60 w-full mt-2 inline-flex items-center justify-center px-4 py-2.5 rounded bg-primary text-on-primary hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 font-label text-label-lg transition-colors duration-state-change"
      >
        {isSubmitting ? 'Signing in...' : 'Login'}
      </button>
    </form>
  );
}