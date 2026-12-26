import { MasonryBackground } from './components/MasonryBackground';
import { BrandLogo } from './components/BrandLogo';
import { RegisterForm } from './components/RegisterForm';
import { Link } from 'react-router-dom';

export function RegisterPage() {
  const handleRegister = (values: {
    fullName: string;
    email: string;
    password: string;
  }) => {
    // Replace with your API call / navigation logic
    console.log('Registering user:', values);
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
              Create your account
            </h1>
            <p className="font-body text-body-sm text-on-surface-variant">
              Use as personal cloud storage.
            </p>
          </header>

          <RegisterForm onSubmit={handleRegister} />

          <footer className="pt-4 border-t border-outline text-center">
            <p className="font-body text-body-sm text-on-surface-variant">
              Already have an account?{' '}
              <Link
                to="/login"
                className="font-label text-label-md text-on-primary-container hover:underline"
              >
                Login
              </Link>
            </p>
          </footer>
        </section>
      </div>
    </main>
  );
}