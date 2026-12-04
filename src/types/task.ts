export enum Priority {
  High = 'High',
  Medium = 'Medium',
  Low = 'Low',
}

export enum TaskFilter {
  All = 'all',
  Pending = 'pending',
  Completed = 'completed',
  HighPriority = 'high',
}

export enum ActiveView {
  Dashboard = 'dashboard',
  Tasks = 'tasks',
  Add = 'add',
  About = 'about',
}

export interface StudyTask {
  id: string;
  title: string;
  subject: string;
  description: string;
  studyDate: string;
  priority: Priority;
  completed: boolean;
  createdAt: string;
}

export interface StudyTaskInput {
  title: string;
  subject: string;
  description: string;
  studyDate: string;
  priority: Priority;
}

export interface TaskCounts {
  all: number;
  pending: number;
  completed: number;
  high: number;
}
