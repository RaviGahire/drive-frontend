import { Cloud } from 'lucide-react';

export function BrandLogo() {
  return (
    <div className="flex items-center justify-center gap-2.5">
      <div className="w-9 h-9 rounded bg-primary text-on-primary flex items-center justify-center">
        <Cloud className="w-5 h-5" aria-hidden="true" />
      </div>
      <span className="font-headline text-headline-lg text-on-surface">
        CloudNest
      </span>
    </div>
  );
}