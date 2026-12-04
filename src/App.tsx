/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CalendarDays,
  ClipboardCheck,
  ChartNoAxesColumnIncreasing,
  Plus,
  Zap,
} from 'lucide-react';
import { ConfirmModal } from './components/ConfirmModal';
import { Dashboard } from './components/Dashboard';
import { EditModal } from './components/EditModal';
import { Navbar } from './components/Navbar';
import { TaskFilters } from './components/TaskFilters';
import { TaskForm } from './components/TaskForm';
import { TaskList } from './components/TaskList';
import { Toast } from './components/Toast';
import { getInitialSampleTasks } from './data/sampleTasks';
import {
  ActiveView,
  Priority,
  StudyTask,
  StudyTaskInput,
  TaskCounts,
  TaskFilter,
} from './types/task';

const STORAGE_KEY = 'studyflow_tasks_v1';

function isValidPriority(value: unknown): value is Priority {
  return value === Priority.High || value === Priority.Medium || value === Priority.Low;
}

function loadTasksFromStorage(): StudyTask[] {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved !== null) {
      const parsed: unknown = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        return parsed.filter(
          (item): item is StudyTask =>
            typeof item === 'object' &&
            item !== null &&
            typeof (item as StudyTask).id === 'string' &&
            typeof (item as StudyTask).title === 'string' &&
            typeof (item as StudyTask).subject === 'string' &&
            typeof (item as StudyTask).description === 'string' &&
            typeof (item as StudyTask).studyDate === 'string' &&
            typeof (item as StudyTask).completed === 'boolean' &&
            isValidPriority((item as StudyTask).priority)
        );
      }
    }
  } catch (error) {
    console.error('Failed to read study tasks from LocalStorage:', error);
  }
  return getInitialSampleTasks();
}

export default function App() {
  const [tasks, setTasks] = useState<StudyTask[]>(loadTasksFromStorage);
  const [activeView, setActiveView] = useState<ActiveView>(ActiveView.Dashboard);
  const [activeFilter, setActiveFilter] = useState<TaskFilter>(TaskFilter.All);
  const [searchQuery, setSearchQuery] = useState('');
  const [editingTask, setEditingTask] = useState<StudyTask | null>(null);
  const [deletingTask, setDeletingTask] = useState<StudyTask | null>(null);
  const [toastMessage, setToastMessage] = useState('');
  const toastTimerRef = useRef<number | null>(null);

  // Persist tasks automatically to LocalStorage whenever tasks change
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (error) {
      console.error('Failed to save study tasks to LocalStorage:', error);
    }
  }, [tasks]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = (message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage('');
    }, 3200);
  };

  const handleAddTask = (input: StudyTaskInput) => {
    const newTask: StudyTask = {
      id: `task-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      ...input,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTasks((prev) => [newTask, ...prev]);
    setActiveView(ActiveView.Tasks);
    setActiveFilter(TaskFilter.All);
    setSearchQuery('');
    showToast('Study task added successfully.');
  };

  const handleUpdateTask = (id: string, updatedFields: StudyTaskInput) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, ...updatedFields } : task))
    );
    setEditingTask(null);
    showToast('Study task updated successfully.');
  };

  const handleDeleteTask = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
    setDeletingTask(null);
    showToast('Study task deleted successfully.');
  };

  const handleToggleComplete = (id: string) => {
    const target = tasks.find((task) => task.id === id);
    if (!target) return;

    const nextCompleted = !target.completed;
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, completed: nextCompleted } : task))
    );
    showToast(nextCompleted ? 'Task marked as completed.' : 'Task moved back to pending.');
  };

  const counts: TaskCounts = useMemo(
    () => ({
      all: tasks.length,
      pending: tasks.filter((task) => !task.completed).length,
      completed: tasks.filter((task) => task.completed).length,
      high: tasks.filter((task) => task.priority === Priority.High).length,
    }),
    [tasks]
  );

  const filteredTasks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return tasks.filter((task) => {
      const matchesFilter =
        activeFilter === TaskFilter.All ||
        (activeFilter === TaskFilter.Pending && !task.completed) ||
        (activeFilter === TaskFilter.Completed && task.completed) ||
        (activeFilter === TaskFilter.HighPriority && task.priority === Priority.High);

      const matchesSearch =
        !query ||
        task.title.toLowerCase().includes(query) ||
        task.subject.toLowerCase().includes(query) ||
        (task.description ?? '').toLowerCase().includes(query);

      return matchesFilter && matchesSearch;
    });
  }, [tasks, activeFilter, searchQuery]);

  const handleResetFilters = () => {
    setActiveFilter(TaskFilter.All);
    setSearchQuery('');
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F4F6FA] text-slate-900">
      <Navbar
        activeView={activeView}
        onSelectView={setActiveView}
        pendingCount={counts.pending}
      />

      <main className="mx-auto w-full max-w-6xl flex-1 space-y-6 px-4 py-7 sm:px-6 sm:py-8">
        {activeView === ActiveView.Dashboard && (
          <>
            <Dashboard
              tasks={tasks}
              onToggleComplete={handleToggleComplete}
              onNavigate={setActiveView}
            />

            <section
              className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6"
              aria-label="Study Tasks Overview"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">All Study Tasks</h2>
                  <p className="mt-0.5 text-sm text-slate-500">
                    Filter, update, or check off your scheduled coursework
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveView(ActiveView.Add)}
                  className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>Add Task</span>
                </button>
              </div>

              <TaskFilters
                activeFilter={activeFilter}
                onFilterChange={setActiveFilter}
                counts={counts}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
              />

              <TaskList
                tasks={filteredTasks}
                activeFilter={activeFilter}
                searchQuery={searchQuery}
                onToggleComplete={handleToggleComplete}
                onEdit={setEditingTask}
                onDelete={setDeletingTask}
                onAddClick={() => setActiveView(ActiveView.Add)}
                onResetFilters={handleResetFilters}
              />
            </section>
          </>
        )}

        {activeView === ActiveView.Tasks && (
          <section
            className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6"
            aria-label="My Study Tasks"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                  My Study Tasks
                </h1>
                <p className="mt-1 text-sm text-slate-500">
                  Organize assignments, filter by priority or status, and track completion
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveView(ActiveView.Add)}
                className="inline-flex min-h-[42px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>Add Study Task</span>
              </button>
            </div>

            <TaskFilters
              activeFilter={activeFilter}
              onFilterChange={setActiveFilter}
              counts={counts}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
            />

            <TaskList
              tasks={filteredTasks}
              activeFilter={activeFilter}
              searchQuery={searchQuery}
              onToggleComplete={handleToggleComplete}
              onEdit={setEditingTask}
              onDelete={setDeletingTask}
              onAddClick={() => setActiveView(ActiveView.Add)}
              onResetFilters={handleResetFilters}
            />
          </section>
        )}

        {activeView === ActiveView.Add && (
          <section
            className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 sm:p-8"
            aria-label="Add New Study Task"
          >
            <div className="mb-6 border-b border-slate-100 pb-4">
              <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                Add New Study Task
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                Schedule an assignment, reading session, or exam review
              </p>
            </div>

            <TaskForm
              onSubmit={handleAddTask}
              onCancel={() => setActiveView(ActiveView.Tasks)}
              submitLabel="Add Task"
            />
          </section>
        )}

        {activeView === ActiveView.About && (
          <section
            className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
            aria-label="About This Project"
          >
            <div className="bg-blue-600 px-6 py-8 text-white sm:px-8 sm:py-9">
              <p className="text-sm font-medium text-blue-100">Student Study Planner</p>
              <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
                About This Project
              </h1>
            </div>

            <div className="p-6 sm:p-8">
              <div className="max-w-3xl">
                <h2 className="text-xl font-bold text-slate-900">Plan smarter. Study with purpose.</h2>
                <p className="mt-3 text-base leading-7 text-slate-600">
                  Studyplanner helps students organize their daily study tasks in one clear,
                  easy-to-use workspace. It combines thoughtful scheduling with simple task
                  management so you can stay focused, follow your plan, and make steady progress.
                </p>
              </div>

              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-700">
                    <CalendarDays className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-bold text-slate-900">Study Scheduling</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    Set study dates and keep coursework, readings, assignments, and exam reviews organized.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-700">
                    <ClipboardCheck className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-bold text-slate-900">Task Management</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    Add, edit, filter, prioritize, and complete tasks as your schedule changes.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-700">
                    <ChartNoAxesColumnIncreasing className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-bold text-slate-900">Progress Tracking</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    Check pending and completed work through the dashboard and track overall momentum.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-700">
                    <Zap className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-bold text-slate-900">Better Productivity</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    Turn busy days into manageable study plans and build consistent habits over time.
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white px-4 py-5 text-center text-xs text-slate-500">
        StudyFlow — Student Study Planner
      </footer>

      <EditModal
        task={editingTask}
        onSave={handleUpdateTask}
        onClose={() => setEditingTask(null)}
      />

      <ConfirmModal
        task={deletingTask}
        onConfirm={handleDeleteTask}
        onCancel={() => setDeletingTask(null)}
      />

      <Toast message={toastMessage} onClose={() => setToastMessage('')} />
    </div>
  );
}
