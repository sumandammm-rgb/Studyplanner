export function formatOffsetDate(offsetDays: number): string {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getTodayDateInput(): string {
  return formatOffsetDate(0);
}

export function formatDisplayDate(dateStr: string): string {
  if (!dateStr) return 'No date';
  const date = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function getRelativeDueHint(dateStr: string, completed: boolean): { label: string; isOverdue: boolean } {
  if (completed) {
    return { label: 'Completed', isOverdue: false };
  }
  if (!dateStr) {
    return { label: 'Unscheduled', isOverdue: false };
  }
  const todayStr = getTodayDateInput();
  if (dateStr === todayStr) {
    return { label: 'Due Today', isOverdue: false };
  }
  const today = new Date(`${todayStr}T00:00:00`);
  const target = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(target.getTime())) {
    return { label: dateStr, isOverdue: false };
  }
  const diffDays = Math.round((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  if (diffDays < 0) {
    const overdueDays = Math.abs(diffDays);
    return {
      label: `${overdueDays}d overdue`,
      isOverdue: true,
    };
  }
  if (diffDays === 1) {
    return { label: 'Tomorrow', isOverdue: false };
  }
  return { label: `In ${diffDays} days`, isOverdue: false };
}
