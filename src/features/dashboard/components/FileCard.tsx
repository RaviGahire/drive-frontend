import { useState } from 'react';
import { MoreVertical, Eye, Download, Trash2 } from 'lucide-react';

export function FileCard({ file }: any) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <article className="flex h-full flex-col gap-3 rounded-lg border border-outline bg-surface p-4 transition-colors duration-state-change hover:border-outline-strong">
      <header className="flex items-start justify-between gap-2">
        {file.image ? (
          <img
            src={file.image}
            alt={`${file.name} preview`}
            className="h-10 w-12 shrink-0 rounded border border-outline object-cover"
          />
        ) : (
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded ${file.color}`}
          >
            {file.icon}
          </div>
        )}

        <div className="relative">
          <button
            type="button"
            onClick={() => setMenuOpen((value) => !value)}
            aria-label={`Actions for ${file.name}`}
            aria-expanded={menuOpen}
            className="inline-flex h-8 w-8 items-center justify-center rounded text-on-surface-variant hover:bg-surface-container hover:text-on-surface"
          >
            <MoreVertical size={16} />
          </button>
          {menuOpen && (
            <div className="absolute right-0 z-20 mt-1 w-44 rounded-md border border-outline bg-surface py-1 shadow-lg">
              <button className="flex w-full items-center gap-2 px-3 py-2 text-left font-body text-body-md text-on-surface hover:bg-surface-variant">
                <Eye size={16} className="text-on-surface-variant" /> Preview
              </button>
              <button className="flex w-full items-center gap-2 px-3 py-2 text-left font-body text-body-md text-on-surface hover:bg-surface-variant">
                <Download size={16} className="text-on-surface-variant" />{' '}
                Download
              </button>
              <div className="my-1 border-t border-outline" />
              <button className="flex w-full items-center gap-2 px-3 py-2 text-left font-body text-body-md text-on-danger-container hover:bg-danger-container">
                <Trash2 size={16} /> Move to Trash
              </button>
            </div>
          )}
        </div>
      </header>

      <div className="flex min-w-0 flex-col gap-1">
        <a
          href="/file-preview"
          className="truncate font-title text-title-md text-on-surface hover:text-on-primary-container"
        >
          {file.name}
        </a>
        <p className="font-body text-body-sm tabular-nums text-on-surface-variant">
          {file.details}
        </p>
      </div>
    </article>
  );
}
