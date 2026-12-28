import { Upload, Star, FolderPlus } from 'lucide-react';
import { activities } from '../data/dashboardData';

const activityIcons = { upload: Upload, star: Star, folder: FolderPlus };
const activityColors = {
  upload: 'bg-primary-container text-on-primary-container',
  star: 'bg-warning-container text-warning',
  folder: 'bg-success-container text-on-success-container',
};

export function RecentActivity() {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="font-headline text-headline-md text-on-surface">Recent activity</h2>
      <div className="flex flex-col gap-4 rounded-lg border border-outline bg-surface p-5">
        {activities.map((activity, index) => {
          const Icon = activityIcons.upload;
          return (
            <div key={activity.IconName}>
              <div className="flex items-start gap-3">
                <div className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${activityColors.star}`}>
                  <Icon size={16} />
                </div>
                <div className="flex min-w-0 flex-col gap-0.5">
                  <p className="font-body text-body-md text-on-surface">{activity.text}</p>
                  <span className="font-body text-body-sm text-on-surface-variant">{activity.time}</span>
                </div>
              </div>
              {index < activities.length - 1 && <div className="mt-4 border-t border-outline" />}
            </div>
          );
        })}
      </div>
    </section>
  );
}
