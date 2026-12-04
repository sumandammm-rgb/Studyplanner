import { Calendar, Check, Pencil, Trash2 } from 'lucide-react';
import { Priority, StudyTask } from '../types/task';
import { formatDisplayDate } from '../utils/date';

interface TaskCardProps {
  task: StudyTask;
  onToggleComplete: (id: string) => void;
  onEdit: (task: StudyTask) => void;
  onDelete: (task: StudyTask) => void;
}

const PRIORITY_STYLES: Record<Priority, string> = {
  [Priority.High]: 'text-rose-600',
  [Priority.Medium]: 'text-amber-600',
  [Priority.Low]: 'text-blue-600',
};

export function TaskCard({ task, onToggleComplete, onEdit, onDelete }: TaskCardProps) {
  return (
    <article
      className={`flex flex-col rounded-xl border p-5 transition-all duration-150 ${
        task.completed
          ? 'border-slate-200/80 bg-slate-50/70'
          : 'border-slate-200 bg-white hover:border-blue-200 hover:shadow-sm'
      }`}
    >
      {/* Top Metadata Line (clean unboxed text) */}
      <div className="flex items-center justify-between gap-2 text-xs">
        <div className="flex min-w-0 items-center gap-1.5 truncate">
          <span className="truncate font-semibold text-blue-700">{task.subject}</span>
          <span className="text-slate-300" aria-hidden="true">
            ·
          </span>
          <span className={`shrink-0 font-semibold ${PRIORITY_STYLES[task.priority]}`}>
            {task.priority} Priority
          </span>
        </div>

        <span
          className={`shrink-0 font-semibold ${
            task.completed ? 'text-emerald-700' : 'text-slate-500'
          }`}
        >
          {task.completed ? 'Completed' : 'Pending'}
        </span>
      </div>

      {/* Title & Description */}
      <div className="mt-3 flex-1">
        <h3
          className={`text-base font-bold leading-snug ${
            task.completed ? 'text-slate-400 line-through' : 'text-slate-900'
          }`}
        >
          {task.title}
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">
          {task.description || 'No additional study notes provided.'}
        </p>
      </div>

      {/* Date Metadata */}
      <div className="mt-4 flex items-center gap-1.5 border-t border-slate-100 pt-3.5 text-xs text-slate-500">
        <Calendar className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
        <span>Study Date:</span>
        <span className="font-mono font-medium tabular-nums text-slate-700">
          {formatDisplayDate(task.studyDate)}
        </span>
      </div>

      {/* Card Actions */}
      <div className="mt-3.5 flex items-center justify-between gap-2 pt-1">
        <button
          type="button"
          onClick={() => onToggleComplete(task.id)}
          role="checkbox"
          aria-checked={task.completed}
          className={`inline-flex min-h-[38px] items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
            task.completed
              ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
              : 'bg-slate-100 text-slate-700 hover:bg-blue-50 hover:text-blue-700'
          }`}
        >
          <span
            className={`flex h-4 w-4 items-center justify-center rounded border transition-colors ${
              task.completed
                ? 'border-emerald-600 bg-emerald-600 text-white'
                : 'border-slate-400 bg-white text-transparent'
            }`}
          >
            <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
          </span>
          <span className="whitespace-nowrap">
            {task.completed ? 'Mark Pending' : 'Mark Complete'}
          </span>
        </button>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onEdit(task)}
            aria-label={`Edit "${task.title}"`}
            className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
          >
            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Edit</span>
          </button>

          <button
            type="button"
            onClick={() => onDelete(task)}
            aria-label={`Delete "${task.title}"`}
            className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-rose-600 transition-colors hover:border-rose-200 hover:bg-rose-50"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Delete</span>
          </button>
        </div>
      </div>
    </article>
  );
}
