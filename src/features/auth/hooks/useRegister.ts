import { useCallback, useState } from 'react';
import { useAuth } from '../../../context/AuthContext';
import type { AuthUser, RegisterPayload } from '../services/authServices';

export interface ApiErrorShape {
  status?: number;
  message?: string;
  code?: string;
}

function getErrorMessage(err: unknown): string {
  if (typeof err === 'object' && err !== null && 'message' in err) {
    const msg = (err as ApiErrorShape).message;
    if (typeof msg === 'string' && msg.trim().length > 0) {
      return msg;
    }
  }
  if (err instanceof Error && err.message.trim().length > 0) {
    return err.message;
  }
  return 'Unable to create account';
}

export function useRegister() {
  const { register } = useAuth();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [user, setUser] = useState<AuthUser | null>(null);

  const run = useCallback(
    async (payload: RegisterPayload): Promise<AuthUser | null> => {
      setLoading(true);
      setError(null);
      setUser(null);

      try {
        const createdUser = await register(payload);
        setUser(createdUser);
        return createdUser;
      } catch (err) {
        setError(getErrorMessage(err));
        return null;
      } finally {
        setLoading(false);
      }
    },
    [register]
  );

  const resetError = useCallback(() => {
    setError(null);
  }, []);

  return {
    register: run,
    loading,
    error,
    user,
    resetError,
  };
}