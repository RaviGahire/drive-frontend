import { CircleAlert, CircleCheck, FileImage } from 'lucide-react';
import type { UploadFile } from '../types/upload.types';

interface Props {
  file: UploadFile;
  onCancel: (id: string) => void;
  onRetry: (id: string) => void;
  onPause: (id: string) => void;
  onResume: (id: string) => void;
}

const styles = {
  uploading: {
    card: 'bg-surface border-outline',
    icon: 'bg-primary-container text-on-primary-container',
    text: 'text-on-surface-variant',
    Icon: FileImage,
  },
  paused: {
    card: 'bg-surface border-outline',
    icon: 'bg-surface-container text-on-surface-variant',
    text: 'text-on-surface-variant',
    Icon: FileImage,
  },
  completed: {
    card: 'bg-success-container/40 border-success/30',
    icon: 'bg-success-container text-on-success-container',
    text: 'text-on-success-container',
    Icon: CircleCheck,
  },
  failed: {
    card: 'bg-danger-container/50 border-danger/30',
    icon: 'bg-danger-container text-on-danger-container',
    text: 'text-on-danger-container',
    Icon: CircleAlert,
  },
    idle: {
    card: 'bg-danger-container/50 border-danger/30',
    icon: 'bg-danger-container text-on-danger-container',
    text: 'text-on-danger-container',
    Icon: CircleAlert,
  },
};

const textButton =
  'cursor-pointer px-2.5 py-1 rounded text-on-surface-variant hover:text-on-surface hover:bg-surface-container font-label text-label-sm';

const outlineButton =
  'cursor-pointer px-2.5 py-1 rounded bg-surface border border-outline text-on-surface hover:bg-surface-variant font-label text-label-sm';

export function UploadItem({ file, onCancel, onRetry, onPause, onResume }: Props) {
 

  const { card, icon, text, Icon } = styles[file?.status];

  const isActive = file?.status === 'uploading' || file?.status === 'paused';

    return (
    <div className={`p-3.5 rounded-md border flex flex-col gap-2.5 ${card}`}>
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className={`w-9 h-9 rounded flex items-center justify-center shrink-0 ${icon}`}>
            <Icon className="w-4 h-4" aria-hidden="true" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-body text-body-md font-medium text-on-surface truncate">
              {file.name}
            </span>
            <span className={`font-body text-body-sm tabular-nums ${text}`}>
              {file.detail}
            </span>
          </div>
        </div>

        {isActive && (
          <div className="flex shrink-0 gap-1">
            {file.status === 'uploading' ? (
              <button type="button" onClick={() => onPause(file.id)} className={textButton}>
                Pause
              </button>
            ) : (
              <button type="button" onClick={() => onResume(file.id)} className={textButton}>
                Resume
              </button>
            )}
            <button type="button" onClick={() => onCancel(file.id)} className={textButton}>
              Cancel
            </button>
          </div>
        )}

        {file.status === 'completed' && (
          <span className="font-label text-label-sm text-on-success-container">Done</span>
        )}

        {file.status === 'failed' && (
          <div className="flex shrink-0 gap-1">
            <button type="button" onClick={() => onRetry(file.id)} className={outlineButton}>
              Retry
            </button>
            <button type="button" onClick={() => onCancel(file.id)} className={outlineButton}>
              Remove
            </button>
          </div>
        )}
      </div>

      {isActive && (
        <div
          className="w-full h-1.5 rounded-full bg-surface-container overflow-hidden"
          role="progressbar"
          aria-label={file.name}
          aria-valuenow={file.progress ?? 0}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div className="h-full rounded-full bg-primary" style={{ width: `${file.progress ?? 0}%` }} />
        </div>
      )}
    </div>
  );
}