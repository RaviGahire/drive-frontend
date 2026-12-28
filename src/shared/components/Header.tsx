import { useState } from 'react';
import {
  Menu,
  Search,
  Bell,
  CircleHelp,
  ChevronDown,
  UserRound,
  Settings,
  LogOut,
  ChevronUp,
} from 'lucide-react';
import { useLogout } from '../../features/auth/hooks/useLogout';
import { useNavigate } from 'react-router-dom';

export default function Header({ onMenuClick }: any) {
  const [accountOpen, setAccountOpen] = useState(false);
  const { error, loading, logout } = useLogout();

  const navigate = useNavigate();

  const handleLogout = async () => {
    if (loading) return;
    await logout();
    navigate('/login');
  };

  if (error) {
    alert('Error while logout');
  }

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-outline bg-surface px-4 sm:px-8">
      <div className="flex w-full max-w-xl flex-1 items-center gap-3">
        <button
          onClick={onMenuClick}
          aria-label={'Open navigation'}
          className="inline-flex h-9 w-9 items-center justify-center rounded text-on-surface-variant hover:bg-surface-container lg:hidden"
        >
          <Menu size={20} />
        </button>
        <div className="relative flex w-full items-center">
          <Search
            size={16}
            className="pointer-events-none absolute left-3.5 text-on-surface-variant"
          />
          <input
            type="search"
            aria-label="Search files and folders"
            placeholder="Search files and folders..."
            className="w-full rounded border border-outline bg-surface-variant py-2 pl-10 pr-16 font-body text-body-md text-on-surface placeholder:text-on-surface-variant transition-colors focus:border-primary focus:bg-surface focus:outline-none focus:ring-1 focus:ring-primary"
          />
          <kbd className="absolute right-3 hidden rounded-sm border border-outline bg-surface px-1.5 py-0.5 font-mono text-mono-sm text-on-surface-variant sm:inline-block">
            ⌘K
          </kbd>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          aria-label="Notifications"
          className="cursor-pointer relative inline-flex h-9 w-9 items-center justify-center rounded text-on-surface-variant transition-colors hover:bg-surface-container hover:text-on-surface"
        >
          <Bell size={16} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-primary" />
        </button>
        <button
          aria-label="Help and support"
          className="cursor-pointer hidden h-9 w-9 items-center justify-center rounded text-on-surface-variant transition-colors hover:bg-surface-container hover:text-on-surface sm:inline-flex"
        >
          <CircleHelp size={16} />
        </button>

        <div className="relative ">
          <button
            onClick={() => setAccountOpen((value) => !value)}
            aria-haspopup="true"
            aria-expanded={accountOpen}
            aria-label="Account menu"
            className="flex items-center gap-2 p-1"
          >
            <img
              src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=faces"
              alt=""
              className="h-8 w-8 rounded-full border border-outline object-cover"
            />
            {accountOpen ? (
              <ChevronDown
                size={14}
                className="hidden text-on-surface-variant sm:block"
                cursor-pointer
              />
            ) : (
              <ChevronUp
                size={14}
                className="hidden text-on-surface-variant sm:block"
                cursor-pointer
              />
            )}
          </button>
          {accountOpen && (
            <div className="absolute right-0 z-30 mt-2 w-48 rounded-md border border-outline bg-surface py-1 shadow-lg">
              {/* Profile Btn */}
              <button className="cursor-pointer flex w-full items-center gap-2 px-3 py-2 text-left font-body text-body-md text-on-surface hover:bg-surface-variant">
                <UserRound size={16} className="text-on-surface-variant" />{' '}
                Profile
              </button>
              {/* Settings Btn */}
              <button className="cursor-pointer flex w-full items-center gap-2 px-3 py-2 text-left font-body text-body-md text-on-surface hover:bg-surface-variant">
                <Settings size={16} className="text-on-surface-variant" />{' '}
                Settings
              </button>
              {/* Logout Btn */}
              <div className="my-1 border-t border-outline" />
              <button
                onClick={handleLogout}
                className="cursor-pointer flex w-full items-center gap-2 px-3 py-2 text-left font-body text-body-md text-on-danger-container hover:bg-danger-container"
              >
                <LogOut size={16} /> Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
