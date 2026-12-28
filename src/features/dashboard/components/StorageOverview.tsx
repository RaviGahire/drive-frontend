import { HardDrive, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function StorageOverview() {
  return (
    <section aria-label="Storage overview">
      <article className="flex flex-col gap-5 rounded-lg border border-outline bg-surface p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-primary-container text-on-primary-container">
              <HardDrive size={20} />
            </div>
            <div className="flex flex-col">
              <h2 className="font-headline text-headline-md text-on-surface">Storage Overview</h2>
              <p className="font-body text-body-sm text-on-surface-variant">Personal Storage</p>
            </div>
          </div>
          <Link to="/storage" className="inline-flex items-center gap-1 font-label text-label-md text-on-primary-container hover:underline">
            Manage storage <ArrowRight size={14} />
          </Link>
        </div>

        <div className="flex flex-col gap-2">
          <div className="h-3 w-full overflow-hidden rounded-full bg-surface-container" role={"progressbar"} aria-Valuenow={43} aria-valuemin={0} aria-valuemax={100} aria-label={"6.4 GB of 15 GB used"}>
            <div className="h-full w-[42.7%] rounded-full bg-primary" />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 border-t border-outline pt-4 sm:grid-cols-3">
          <Metric label="Total storage" value="15 GB" />
          <Metric label="Used storage" value="6.4 GB" valueClass="text-on-primary-container" />
          <Metric label="Available storage" value="8.6 GB" valueClass="text-on-success-container" />
        </div>
      </article>
    </section>
  );
}

function Metric({ label, value, valueClass = 'text-on-surface' }:any) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="font-label text-label-md text-on-surface-variant">{label}</span>
      <span className={`font-headline text-headline-md tabular-nums ${valueClass}`}>{value}</span>
    </div>
  );
}
