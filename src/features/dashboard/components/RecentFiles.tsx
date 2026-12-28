import { recentFiles } from '../data/dashboardData';
import {FileCard} from './FileCard';

export function RecentFiles() {
  return (
    <section className="flex flex-col gap-4 xl:col-span-2">
      <div className="flex items-center justify-between">
        <h2 className="font-headline text-headline-md text-on-surface">Recently uploaded files</h2>
        <a href="/recent" className="font-label text-label-md text-on-surface-variant transition-colors hover:text-on-surface">See all recent</a>
      </div>
      <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2">
        {recentFiles.map((file) => <FileCard key={file?.name} file={file} />)}
      </div>
    </section>
  );
}
