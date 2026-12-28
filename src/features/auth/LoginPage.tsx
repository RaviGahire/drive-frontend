import { MasonryBackground } from './components/MasonryBackground';
import { BrandLogo } from './components/BrandLogo';
import { LoginForm, type LoginFormValues } from './components/LoginForm';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useLogin } from './hooks/useLogin';

interface LocationState {
  from?: {
    pathname?: string;
  };
}

export function LoginPage() {
  const { login, loading, error, resetError } = useLogin();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogin = async (values: LoginFormValues) => {
    const authenticatedUser = await login({
      email: values.email,
      password: values.password,
    });
    if (!authenticatedUser) return;

    const from = (location.state as LocationState | null)?.from?.pathname;
    const isSafeInternalPath =
      typeof from === 'string' &&
      from.startsWith('/') &&
      !from.startsWith('//');
    const target =
      isSafeInternalPath && from !== '/login' ? from : '/dashboard';

    navigate(target, { replace: true });
  };

  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center p-4 sm:p-8 overflow-hidden bg-background text-on-background font-body antialiased">
      {/* Bg-Images-Grid */}
      <MasonryBackground />

      <div className="relative z-10 w-full max-w-md flex flex-col gap-6">
        <BrandLogo />

        <section className="bg-surface border border-outline rounded-xl p-6 sm:p-8 flex flex-col gap-6 shadow-sm">
          <header className="flex flex-col gap-1 text-center">
            <h1 className="font-headline text-headline-md text-on-surface">
              Welcome back
            </h1>
            <p className="font-body text-body-sm text-on-surface-variant">
              Sign in to access your files and folders.
            </p>
          </header>

          {error && (
            <div
              role="alert"
              className="text-red-500 text-sm"
            >
              {error}
            </div>
          )}

          <LoginForm
            onSubmit={handleLogin}
            isSubmitting={loading}
            onValuesChange={error ? resetError : undefined}
          />

          <footer className="pt-4 border-t border-outline text-center">
            <p className="font-body text-body-sm text-on-surface-variant">
              Don&apos;t have an account?{' '}
              <Link
                to="/register"
                className="font-label text-label-md text-on-primary-container hover:underline"
              >
                Create an account
              </Link>
            </p>
          </footer>
        </section>
      </div>
    </main>
  );
}