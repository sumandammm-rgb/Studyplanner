import { Search } from 'lucide-react';
import { TaskCounts, TaskFilter } from '../types/task';

interface TaskFiltersProps {
  activeFilter: TaskFilter;
  onFilterChange: (filter: TaskFilter) => void;
  counts: TaskCounts;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export function TaskFilters({
  activeFilter,
  onFilterChange,
  counts,
  searchQuery,
  onSearchChange,
}: TaskFiltersProps) {
  const filters = [
    { id: TaskFilter.All, label: 'All Tasks', count: counts.all },
    { id: TaskFilter.Pending, label: 'Pending Tasks', count: counts.pending },
    { id: TaskFilter.Completed, label: 'Completed Tasks', count: counts.completed },
    { id: TaskFilter.HighPriority, label: 'High Priority Tasks', count: counts.high },
  ];

  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <div
        className="flex flex-wrap items-center gap-1 rounded-xl bg-slate-100 p-1"
        role="tablist"
        aria-label="Filter study tasks"
      >
        {filters.map((filter) => {
          const isActive = activeFilter === filter.id;
          return (
            <button
              key={filter.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onFilterChange(filter.id)}
              className={`inline-flex min-h-[38px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all sm:text-sm ${
                isActive
                  ? 'bg-white text-blue-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <span>{filter.label}</span>
              <span
                className={`font-mono text-xs tabular-nums ${
                  isActive ? 'text-blue-600' : 'text-slate-400'
                }`}
              >
                {filter.count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="relative w-full lg:w-72">
        <Search
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
          aria-hidden="true"
        />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search title or subject..."
          aria-label="Search study tasks by title, subject, or description"
          className="min-h-[40px] w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-blue-600 focus:bg-white focus:outline-none"
        />
      </div>
    </div>
  );
}
