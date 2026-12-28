import { useState } from 'react';
import { FolderPlus } from 'lucide-react';
import { Header, Sidebar } from '../../shared';
import {StorageOverview} from './components/StorageOverview';
import {QuickAccessFolders} from './components/QuickAccessFolders';
import {RecentFiles} from './components/RecentFiles';
import {RecentActivity} from './components/RecentActivity';

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-background text-on-background antialiased">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex min-w-0 flex-1 flex-col lg:pl-60">
        <Header onMenuClick={() => setSidebarOpen(true)} />

        <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-8 p-4 sm:p-8">
          <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex flex-col gap-1">
              <h1 className="font-headline text-headline-lg text-on-surface">
                Good morning, Ravi
              </h1>
              <p className="font-body text-body-md text-on-surface-variant">
                Here's what's happening with your storage.
              </p>
            </div>
            <a
              href="/my-files"
              className="inline-flex items-center justify-center gap-2 rounded border border-outline bg-surface px-4 py-2 text-on-surface transition-colors hover:border-outline-strong hover:bg-surface-variant"
            >
              <FolderPlus size={16} className="text-on-surface-variant" />
              <span className="font-label text-label-lg">Browse files</span>
            </a>
          </section>

          <StorageOverview />
          <QuickAccessFolders />

          <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-3">
            <RecentFiles />
            <RecentActivity />
          </div>
        </main>
      </div>
    </div>
  );
}
