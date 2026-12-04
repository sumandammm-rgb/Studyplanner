import { useEffect } from 'react';
import { X } from 'lucide-react';
import { StudyTask, StudyTaskInput } from '../types/task';
import { TaskForm } from './TaskForm';

interface EditModalProps {
  task: StudyTask | null;
  onSave: (id: string, updatedFields: StudyTaskInput) => void;
  onClose: () => void;
}

export function EditModal({ task, onSave, onClose }: EditModalProps) {
  useEffect(() => {
    if (!task) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [task, onClose]);

  if (!task) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-task-modal-title"
    >
      <div
        className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <h2 id="edit-task-modal-title" className="text-lg font-bold text-slate-900">
              Edit Study Task
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Update task details, study date, or priority level
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close edit dialog"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <TaskForm
          initialData={task}
          onSubmit={(updatedFields) => onSave(task.id, updatedFields)}
          onCancel={onClose}
          submitLabel="Save Changes"
        />
      </div>
    </div>
  );
}
