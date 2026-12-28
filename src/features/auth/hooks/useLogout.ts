import { useCallback, useState } from 'react';
import { useAuth } from '../../../context/AuthContext';

interface ApiErrorShape {
  message?: string;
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
  return 'Unable to log out';
}

export const useLogout = () => {
  const { logout } = useAuth();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const run = useCallback(async (): Promise<boolean> => {
    setLoading(true);
    setError(null);

    try {
      await logout();
      return true;
    } catch (err) {
      setError(getErrorMessage(err));
      return false;
    } finally {
      setLoading(false);
    }
  }, [logout]);

  const resetError = useCallback(() => {
    setError(null);
  }, []);

  return {
    logout: run,
    loading,
    error,
    resetError,
  };
};