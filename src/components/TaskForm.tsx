import { FormEvent, useEffect, useState } from 'react';
import { Priority, StudyTask, StudyTaskInput } from '../types/task';
import { getTodayDateInput } from '../utils/date';

interface TaskFormProps {
  initialData?: StudyTask | null;
  onSubmit: (data: StudyTaskInput) => void;
  onCancel?: () => void;
  submitLabel?: string;
}

interface FormErrors {
  title?: string;
  subject?: string;
  studyDate?: string;
  priority?: string;
}

export function TaskForm({
  initialData = null,
  onSubmit,
  onCancel,
  submitLabel = 'Add Task',
}: TaskFormProps) {
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [studyDate, setStudyDate] = useState(getTodayDateInput());
  const [priority, setPriority] = useState<Priority>(Priority.Medium);
  const [errors, setErrors] = useState<FormErrors>({});

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title);
      setSubject(initialData.subject);
      setDescription(initialData.description);
      setStudyDate(initialData.studyDate);
      setPriority(initialData.priority);
      setErrors({});
    }
  }, [initialData]);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};

    if (!title.trim()) {
      nextErrors.title = 'Task title is required.';
    } else if (title.trim().length < 3) {
      nextErrors.title = 'Task title must be at least 3 characters long.';
    }

    if (!subject.trim()) {
      nextErrors.subject = 'Subject name is required.';
    }

    if (!studyDate) {
      nextErrors.studyDate = 'Please select a study date.';
    }

    if (!Object.values(Priority).includes(priority)) {
      nextErrors.priority = 'Please choose a valid priority level.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;

    onSubmit({
      title: title.trim(),
      subject: subject.trim(),
      description: description.trim(),
      studyDate,
      priority,
    });

    if (!initialData) {
      setTitle('');
      setSubject('');
      setDescription('');
      setStudyDate(getTodayDateInput());
      setPriority(Priority.Medium);
      setErrors({});
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="task-title" className="block text-sm font-semibold text-slate-800">
            Task Title <span className="text-rose-600">*</span>
          </label>
          <input
            id="task-title"
            name="title"
            type="text"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (errors.title) setErrors((prev) => ({ ...prev, title: undefined }));
            }}
            placeholder="e.g., Review Calculus Integration Techniques"
            aria-invalid={Boolean(errors.title)}
            aria-describedby={errors.title ? 'task-title-error' : undefined}
            className={`mt-1.5 w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none ${
              errors.title
                ? 'border-rose-400 bg-rose-50/40 focus:border-rose-500'
                : 'border-slate-200 bg-slate-50 focus:border-blue-600 focus:bg-white'
            }`}
          />
          {errors.title && (
            <p id="task-title-error" className="mt-1.5 text-xs font-medium text-rose-600">
              {errors.title}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="task-subject" className="block text-sm font-semibold text-slate-800">
            Subject Name <span className="text-rose-600">*</span>
          </label>
          <input
            id="task-subject"
            name="subject"
            type="text"
            value={subject}
            onChange={(e) => {
              setSubject(e.target.value);
              if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
            }}
            placeholder="e.g., Mathematics"
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? 'task-subject-error' : undefined}
            className={`mt-1.5 w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none ${
              errors.subject
                ? 'border-rose-400 bg-rose-50/40 focus:border-rose-500'
                : 'border-slate-200 bg-slate-50 focus:border-blue-600 focus:bg-white'
            }`}
          />
          {errors.subject && (
            <p id="task-subject-error" className="mt-1.5 text-xs font-medium text-rose-600">
              {errors.subject}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="task-date" className="block text-sm font-semibold text-slate-800">
            Study Date <span className="text-rose-600">*</span>
          </label>
          <input
            id="task-date"
            name="studyDate"
            type="date"
            value={studyDate}
            onChange={(e) => {
              setStudyDate(e.target.value);
              if (errors.studyDate) setErrors((prev) => ({ ...prev, studyDate: undefined }));
            }}
            aria-invalid={Boolean(errors.studyDate)}
            aria-describedby={errors.studyDate ? 'task-date-error' : undefined}
            className={`mt-1.5 w-full rounded-lg border px-3.5 py-2.5 font-mono text-sm text-slate-900 transition-colors focus:outline-none ${
              errors.studyDate
                ? 'border-rose-400 bg-rose-50/40 focus:border-rose-500'
                : 'border-slate-200 bg-slate-50 focus:border-blue-600 focus:bg-white'
            }`}
          />
          {errors.studyDate && (
            <p id="task-date-error" className="mt-1.5 text-xs font-medium text-rose-600">
              {errors.studyDate}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <span className="block text-sm font-semibold text-slate-800">
            Priority <span className="text-rose-600">*</span>
          </span>
          <div
            className="mt-1.5 grid grid-cols-3 gap-2.5"
            role="radiogroup"
            aria-label="Task priority"
          >
            {[Priority.High, Priority.Medium, Priority.Low].map((level) => {
              const isSelected = priority === level;
              const selectedClasses =
                level === Priority.High
                  ? 'border-rose-500 bg-rose-50 text-rose-700'
                  : level === Priority.Medium
                  ? 'border-amber-500 bg-amber-50 text-amber-800'
                  : 'border-blue-600 bg-blue-50 text-blue-700';

              return (
                <button
                  key={level}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => {
                    setPriority(level);
                    if (errors.priority) setErrors((prev) => ({ ...prev, priority: undefined }));
                  }}
                  className={`min-h-[42px] whitespace-nowrap rounded-lg border px-3 py-2 text-sm font-semibold transition-colors ${
                    isSelected
                      ? selectedClasses
                      : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {level}
                </button>
              );
            })}
          </div>
          {errors.priority && (
            <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.priority}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="task-description" className="block text-sm font-semibold text-slate-800">
            Description
          </label>
          <textarea
            id="task-description"
            name="description"
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Add chapters, problem numbers, or key concepts to cover..."
            className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-blue-600 focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-4">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="min-h-[42px] whitespace-nowrap rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          className="min-h-[42px] whitespace-nowrap rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
        >
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
