import { ClipboardList, Plus } from 'lucide-react';
import { StudyTask, TaskFilter } from '../types/task';
import { TaskCard } from './TaskCard';

interface TaskListProps {
  tasks: StudyTask[];
  activeFilter: TaskFilter;
  searchQuery: string;
  onToggleComplete: (id: string) => void;
  onEdit: (task: StudyTask) => void;
  onDelete: (task: StudyTask) => void;
  onAddClick: () => void;
  onResetFilters: () => void;
}

export function TaskList({
  tasks,
  activeFilter,
  searchQuery,
  onToggleComplete,
  onEdit,
  onDelete,
  onAddClick,
  onResetFilters,
}: TaskListProps) {
  if (tasks.length === 0) {
    const hasSearch = searchQuery.trim().length > 0;
    const emptyMessages: Record<TaskFilter, string> = {
      [TaskFilter.All]: 'You do not have any study tasks yet. Add your first task to begin planning.',
      [TaskFilter.Pending]: 'No pending study tasks remaining. You are all caught up.',
      [TaskFilter.Completed]: 'No completed tasks yet. Check off a task once you finish studying.',
      [TaskFilter.HighPriority]: 'No high priority tasks found right now.',
    };

    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-6 py-12 text-center">
        <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-blue-50 text-blue-600">
          <ClipboardList className="h-5 w-5" aria-hidden="true" />
        </div>
        <h3 className="mt-3 text-base font-bold text-slate-900">No study tasks found</h3>
        <p className="mx-auto mt-1 max-w-md text-sm text-slate-500">
          {hasSearch
            ? `No tasks matched "${searchQuery.trim()}". Try a different keyword or clear the search.`
            : emptyMessages[activeFilter]}
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          {(hasSearch || activeFilter !== TaskFilter.All) && (
            <button
              type="button"
              onClick={onResetFilters}
              className="min-h-[40px] rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100"
            >
              Show All Tasks
            </button>
          )}
          <button
            type="button"
            onClick={onAddClick}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Add Study Task</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onToggleComplete={onToggleComplete}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
