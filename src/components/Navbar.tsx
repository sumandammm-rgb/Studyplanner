import { useState } from 'react';
import { BookOpen, Menu, Plus, X } from 'lucide-react';
import { ActiveView } from '../types/task';

interface NavbarProps {
  activeView: ActiveView;
  onSelectView: (view: ActiveView) => void;
  pendingCount: number;
}

export function Navbar({ activeView, onSelectView, pendingCount }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSelect = (view: ActiveView) => {
    onSelectView(view);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3 sm:px-6">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleSelect(ActiveView.Dashboard)}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-left text-lg font-bold tracking-tight text-slate-900 transition-colors hover:text-blue-600"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white">
            <BookOpen className="h-5 w-5" aria-hidden="true" />
          </span>
          <span>StudyFlow</span>
        </button>

        {/* Zone 2: Clean Typography Navigation Links */}
        <nav className="hidden items-center gap-6 md:flex" aria-label="Main navigation">
          <button
            type="button"
            onClick={() => handleSelect(ActiveView.Dashboard)}
            className={`relative shrink-0 whitespace-nowrap py-1.5 text-sm font-semibold transition-colors ${
              activeView === ActiveView.Dashboard
                ? 'text-blue-600'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Dashboard
            {activeView === ActiveView.Dashboard && (
              <span className="absolute inset-x-0 -bottom-[13px] h-0.5 bg-blue-600" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => handleSelect(ActiveView.Tasks)}
            className={`relative shrink-0 whitespace-nowrap py-1.5 text-sm font-semibold transition-colors ${
              activeView === ActiveView.Tasks
                ? 'text-blue-600'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <span>My Tasks</span>
            <span className="ml-1.5 font-mono text-xs tabular-nums text-slate-400">
              ({pendingCount})
            </span>
            {activeView === ActiveView.Tasks && (
              <span className="absolute inset-x-0 -bottom-[13px] h-0.5 bg-blue-600" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => handleSelect(ActiveView.About)}
            className={`relative shrink-0 whitespace-nowrap py-1.5 text-sm font-semibold transition-colors ${
              activeView === ActiveView.About
                ? 'text-blue-600'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            About
            {activeView === ActiveView.About && (
              <span className="absolute inset-x-0 -bottom-[13px] h-0.5 bg-blue-600" aria-hidden="true" />
            )}
          </button>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => handleSelect(ActiveView.Add)}
            className="hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-700 md:inline-flex"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Add Task</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 transition-colors hover:bg-slate-100 md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <nav
          className="border-t border-slate-200 bg-white px-4 py-3 md:hidden"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-1.5">
            <button
              type="button"
              onClick={() => handleSelect(ActiveView.Dashboard)}
              className={`flex min-h-[44px] w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-semibold transition-colors ${
                activeView === ActiveView.Dashboard
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              <span>Dashboard</span>
            </button>

            <button
              type="button"
              onClick={() => handleSelect(ActiveView.Tasks)}
              className={`flex min-h-[44px] w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-semibold transition-colors ${
                activeView === ActiveView.Tasks
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              <span>My Tasks</span>
              <span className="font-mono text-xs tabular-nums text-slate-500">
                {pendingCount} pending
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleSelect(ActiveView.About)}
              className={`flex min-h-[44px] w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-semibold transition-colors ${
                activeView === ActiveView.About
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              <span>About</span>
            </button>

            <button
              type="button"
              onClick={() => handleSelect(ActiveView.Add)}
              className="mt-1 flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Add Task</span>
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
