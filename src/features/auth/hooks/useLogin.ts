import { useCallback, useState } from 'react';
import { useAuth } from '../../../context/AuthContext';
import type { AuthUser, LoginPayload } from '../services/authServices';

export interface ApiErrorShape {
  status?: number;
  message?: string;
  code?: string;
}

export function useLogin() {
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [user, setUser] = useState<AuthUser | null>(null);

  const run = useCallback(
    async (payload: LoginPayload): Promise<AuthUser | null> => {
      setLoading(true);
      setError(null);

      try {
        const authenticatedUser = await login(payload);
        setUser(authenticatedUser);
        return authenticatedUser;
      } catch (err) {
        const apiErr = err as ApiErrorShape;
        const message =
          apiErr?.message ??
          (err instanceof Error ? err.message : 'Unable to log in');
        setError(message);
        return null;
      } finally {
        setLoading(false);
      }
    },
    [login]
  );

  const resetError = useCallback(() => {
    setError(null);
  }, []);

  return {
    login: run,
    loading,
    error,
    user,
    resetError,
  };
}