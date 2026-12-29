import {
  Cloud,
  UploadCloud,
  Home,
  FolderOpen,
  Clock3,
  Star,
  Trash2,
  HardDrive,
  Settings,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { UploadModal } from '../../features/upload/UploadModal';

const navigation = [
  { label: 'Home', Icon: Home, active: true },
  { label: 'My Files', Icon: FolderOpen },
  { label: 'Recent', Icon: Clock3 },
  { label: 'Starred', Icon: Star },
  { label: 'Trash', Icon: Trash2 },
  { label: 'Storage', Icon: HardDrive },
];

export default function Sidebar({ open, onClose }: any) {
  const [isModalOpen, setIsModalOpen] = useState<Boolean>(false);

  return (
    <>
      <div
        onClick={onClose}
        className={`fixed inset-0 z-30 bg-on-surface/40 lg:hidden ${open ? 'block' : 'hidden'}`}
        aria-hidden="true"
      />
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-60 flex-col justify-between border-r border-outline bg-surface p-4 transition-transform duration-surface-enter ease-surface-enter lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="flex flex-col gap-5">
          <div className="flex items-center justify-between px-2 pt-1">
            <a
              href="/"
              className="flex items-center gap-2.5 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded bg-primary text-on-primary">
                <Cloud size={17} />
              </span>
              <span className="font-headline text-headline-md text-on-surface">
                CloudNest
              </span>
            </a>
            <button
              onClick={onClose}
              aria-label="Close navigation"
              className="inline-flex h-8 w-8 items-center justify-center rounded text-on-surface-variant hover:bg-surface-container lg:hidden"
            >
              <X size={16} />
            </button>
          </div>
          {/* Upload btn */}
          <button
            onClick={() => setIsModalOpen(true)}
            className=" cursor-pointer inline-flex w-full items-center justify-center gap-2 rounded bg-primary px-4 py-2.5 text-on-primary transition-colors hover:bg-primary-hover"
          >
            <UploadCloud size={16} />
            <span className="font-label text-label-lg">New Upload</span>
          </button>

          <nav aria-label="Main navigation" className="flex flex-col gap-1">
            {navigation.map(({ label, Icon, active }) => (
              <NavLink
                key={label}
                to={
                  label === 'Home'
                    ? '/'
                    : `/${label.toLowerCase().replaceAll(' ', '-')}`
                }
                onClick={onClose}
                aria-current={active ? 'page' : undefined}
                className={`flex items-center gap-3 rounded px-3 py-2 transition-colors duration-state-change ${active ? 'bg-primary-container text-on-primary-container' : 'text-on-surface-variant hover:bg-surface-variant hover:text-on-surface'}`}
              >
                <Icon size={16} className="shrink-0" />
                <span className="font-label text-label-lg">{label}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-3 border-t border-outline pt-4">
          <a
            href="/storage"
            className="flex flex-col gap-2 rounded-md border border-outline bg-surface-variant p-3 transition-colors hover:border-outline-strong"
          >
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-on-surface">
                Storage
              </span>
              <span className="font-label text-label-sm tabular-nums text-on-surface-variant">
                42.7%
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-outline">
              <div className="h-full w-[42.7%] rounded-full bg-primary" />
            </div>
            <span className="font-body text-body-sm tabular-nums text-on-surface-variant">
              6.4 GB of 15 GB used
            </span>
          </a>

          <div className="flex items-center justify-between gap-2 px-1 py-1">
            <div className="flex min-w-0 items-center gap-2.5">
              <img
                src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=faces"
                alt="Ravi Kumar"
                className="h-8 w-8 shrink-0 rounded-full border border-outline object-cover"
              />
              <div className="flex min-w-0 flex-col">
                <span className="truncate font-label text-label-md text-on-surface">
                  Ravi Kumar
                </span>
                <span className="truncate font-body text-body-sm text-on-surface-variant">
                  ravi@cloudnest.io
                </span>
              </div>
            </div>
            <button
              aria-label="Settings"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded text-on-surface-variant transition-colors hover:bg-surface-container hover:text-on-surface"
            >
              <Settings size={16} />
            </button>
          </div>
        </div>
      </aside>
      {isModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <UploadModal onClose={() => setIsModalOpen(false)} />
        </div>
      )}
    </>
  );
}
