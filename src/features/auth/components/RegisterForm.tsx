import { useState, type FormEvent } from 'react';
import { Mail, User } from 'lucide-react';
import { AuthInput } from './AuthInput';
import { PasswordInput } from './PasswordInput';

export interface RegisterFormValues {
  fullName: string;
  email: string;
  password: string;
}

interface RegisterFormProps {
  onSubmit?: (values: RegisterFormValues) => void | Promise<void>;
  isSubmitting?: boolean;
  onValuesChange?: () => void;
}

export function RegisterForm({
  onSubmit,
  isSubmitting = false,
  onValuesChange,
}: RegisterFormProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [confirmError, setConfirmError] = useState('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (password !== confirmPassword) {
      setConfirmError('Passwords do not match.');
      return;
    }

    setConfirmError('');
    void onSubmit?.({ fullName, email, password });
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <AuthInput
        label="Full name"
        type="text"
        placeholder="Ravi Kumar"
        value={fullName}
        onChange={(e) => {
          onValuesChange?.();
          setFullName(e.target.value);
        }}
        icon={<User className="w-4 h-4" />}
        required
      />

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
        placeholder="Create a password"
        autoComplete="new-password"
        minLength={8}
        value={password}
        onChange={(e) => {
          onValuesChange?.();
          setPassword(e.target.value);
          if (confirmError) setConfirmError('');
        }}
        helperText="Must be at least 8 characters."
        toggleAriaLabel="password"
        required
      />

      <PasswordInput
        label="Confirm password"
        placeholder="Re-enter your password"
        autoComplete="new-password"
        minLength={8}
        value={confirmPassword}
        onChange={(e) => {
          onValuesChange?.();
          setConfirmPassword(e.target.value);
          if (confirmError) setConfirmError('');
        }}
        error={confirmError}
        toggleAriaLabel="confirm password"
        required
      />

      <button
        type="submit"
        disabled={isSubmitting}
        aria-busy={isSubmitting}
        className="cursor-pointer disabled:cursor-not-allowed disabled:opacity-60 w-full mt-2 inline-flex items-center justify-center px-4 py-2.5 rounded bg-primary text-on-primary hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 font-label text-label-lg transition-colors duration-state-change"
      >
        {isSubmitting ? 'Creating account...' : 'Create account'}
      </button>
    </form>
  );
}