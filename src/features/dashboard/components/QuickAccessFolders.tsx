import { folders } from '../data/dashboardData';

export function QuickAccessFolders() {
  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="font-headline text-headline-md text-on-surface">Quick access folders</h2>
        <a href="/my-files" className="font-label text-label-md text-on-surface-variant transition-colors hover:text-on-surface">View all</a>
      </div>

      <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {folders.map(({ name, details, icon, color }) => (
          <a key={name} href="/my-files" className="flex h-full items-center gap-3.5 rounded-lg border border-outline bg-surface p-4 transition-colors hover:border-primary">
            <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded ${color}`}>
              {icon}
            </div>
            <div className="flex min-w-0 flex-col">
              <h3 className="truncate font-title text-title-md text-on-surface">{name}</h3>
              <p className="font-body text-body-sm tabular-nums text-on-surface-variant">{details}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
