import { ArrowRight, Check, Plus } from 'lucide-react';
import { ActiveView, Priority, StudyTask } from '../types/task';
import { formatDisplayDate, getRelativeDueHint } from '../utils/date';

interface DashboardProps {
  tasks: StudyTask[];
  onToggleComplete: (id: string) => void;
  onNavigate: (view: ActiveView) => void;
}

const PRIORITY_TEXT_STYLES: Record<Priority, string> = {
  [Priority.High]: 'text-rose-600 font-semibold',
  [Priority.Medium]: 'text-amber-600 font-semibold',
  [Priority.Low]: 'text-blue-600 font-semibold',
};

export function Dashboard({ tasks, onToggleComplete, onNavigate }: DashboardProps) {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => task.completed).length;
  const pendingTasks = totalTasks - completedTasks;
  const progressPercentage =
    totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  const todayFormatted = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  const upcomingTasks = [...tasks]
    .filter((task) => !task.completed)
    .sort((a, b) => a.studyDate.localeCompare(b.studyDate))
    .slice(0, 4);

  return (
    <section className="space-y-6" aria-label="Study Dashboard">
      {/* Welcome Banner */}
      <div className="rounded-2xl bg-blue-600 px-6 py-7 text-white shadow-sm sm:px-8 sm:py-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-2">
            <p className="text-sm font-medium text-blue-100">{todayFormatted}</p>
            <h1 className="text-balance text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Welcome back to your study schedule
            </h1>
            <p className="text-sm leading-relaxed text-blue-100 sm:text-base">
              {totalTasks === 0
                ? 'Start by adding your upcoming coursework, exam reviews, and reading goals.'
                : pendingTasks === 0
                ? 'All scheduled study tasks are complete. Add a new session whenever you are ready.'
                : `You have ${pendingTasks} pending ${
                    pendingTasks === 1 ? 'task' : 'tasks'
                  } remaining across your subjects. Keep steady momentum.`}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate(ActiveView.Add)}
              className="inline-flex min-h-[42px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-white px-4 py-2 text-sm font-semibold text-blue-700 transition-colors hover:bg-blue-50"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Add Study Task</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate(ActiveView.Tasks)}
              className="inline-flex min-h-[42px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-blue-400/70 bg-blue-700/40 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700/70"
            >
              <span>View All Tasks</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* KPI Metrics Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm font-medium text-slate-500">Total Tasks</p>
          <p className="mt-2 font-mono text-3xl font-semibold tabular-nums text-slate-900">
            {totalTasks}
          </p>
          <p className="mt-1 text-xs text-slate-500">Planned across all subjects</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm font-medium text-slate-500">Completed Tasks</p>
          <p className="mt-2 font-mono text-3xl font-semibold tabular-nums text-emerald-600">
            {completedTasks}
          </p>
          <p className="mt-1 text-xs text-slate-500">Finished and checked off</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm font-medium text-slate-500">Pending Tasks</p>
          <p className="mt-2 font-mono text-3xl font-semibold tabular-nums text-amber-600">
            {pendingTasks}
          </p>
          <p className="mt-1 text-xs text-slate-500">Waiting for completion</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-baseline justify-between gap-2">
            <p className="text-sm font-medium text-slate-500">Study Progress</p>
            <span className="font-mono text-xl font-semibold tabular-nums text-blue-600">
              {progressPercentage}%
            </span>
          </div>
          <div
            className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-100"
            role="progressbar"
            aria-valuenow={progressPercentage}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Overall study progress percentage"
          >
            <div
              className="h-full rounded-full bg-blue-600 transition-all duration-300"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
          <p className="mt-2.5 font-mono text-xs tabular-nums text-slate-500">
            {completedTasks} of {totalTasks} tasks complete
          </p>
        </div>
      </div>

      {/* Upcoming Study Tasks */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Upcoming Study Tasks</h2>
            <p className="mt-0.5 text-sm text-slate-500">
              Your next pending sessions ordered by study date
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate(ActiveView.Tasks)}
            className="inline-flex items-center gap-1 whitespace-nowrap text-sm font-semibold text-blue-600 transition-colors hover:text-blue-700"
          >
            <span>See full task list</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {upcomingTasks.length === 0 ? (
          <div className="border-t border-slate-100 py-8 text-center">
            <p className="text-sm font-medium text-slate-700">
              No upcoming pending tasks right now.
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Add a new study goal to keep your semester schedule up to date.
            </p>
            <button
              type="button"
              onClick={() => onNavigate(ActiveView.Add)}
              className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Schedule a Task</span>
            </button>
          </div>
        ) : (
          <ul className="divide-y divide-slate-100 border-t border-slate-100">
            {upcomingTasks.map((task) => {
              const dueHint = getRelativeDueHint(task.studyDate, task.completed);
              return (
                <li
                  key={task.id}
                  className="flex items-start justify-between gap-4 py-3.5 transition-colors hover:bg-slate-50/70 sm:items-center sm:px-2"
                >
                  <div className="flex min-w-0 items-start gap-3.5 sm:items-center">
                    <button
                      type="button"
                      onClick={() => onToggleComplete(task.id)}
                      role="checkbox"
                      aria-checked={task.completed}
                      aria-label={`Mark "${task.title}" as completed`}
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors sm:mt-0 ${
                        task.completed
                          ? 'border-emerald-600 bg-emerald-600 text-white'
                          : 'border-slate-300 bg-white text-transparent hover:border-blue-500'
                      }`}
                    >
                      <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
                    </button>

                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-900">
                        {task.title}
                      </p>
                      <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500">
                        <span className="font-medium text-slate-700">{task.subject}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">
                          {formatDisplayDate(task.studyDate)}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className={PRIORITY_TEXT_STYLES[task.priority]}>
                          {task.priority} Priority
                        </span>
                      </div>
                    </div>
                  </div>

                  <span
                    className={`shrink-0 whitespace-nowrap font-mono text-xs tabular-nums ${
                      dueHint.isOverdue ? 'font-semibold text-rose-600' : 'text-slate-500'
                    }`}
                  >
                    {dueHint.label}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
