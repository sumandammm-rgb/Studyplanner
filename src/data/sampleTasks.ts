import { Priority, StudyTask } from '../types/task';
import { formatOffsetDate } from '../utils/date';

export const getInitialSampleTasks = (): StudyTask[] => [
  {
    id: 'task-sample-1',
    title: 'Review Data Structures: Trees & Graphs',
    subject: 'Computer Science',
    description:
      'Practice BFS, DFS, and binary search tree traversal problems ahead of Friday’s midterm quiz.',
    studyDate: formatOffsetDate(1),
    priority: Priority.High,
    completed: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'task-sample-2',
    title: 'Linear Algebra Problem Set 4',
    subject: 'Mathematics',
    description:
      'Complete eigenvalues, eigenvectors, and matrix diagonalization exercises (questions 1–12).',
    studyDate: formatOffsetDate(2),
    priority: Priority.High,
    completed: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'task-sample-3',
    title: 'Summarize Chapter 6: Cognitive Memory Models',
    subject: 'Psychology',
    description:
      'Compare working memory and long-term encoding pathways into concise lecture review notes.',
    studyDate: formatOffsetDate(3),
    priority: Priority.Medium,
    completed: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'task-sample-4',
    title: 'Draft Titration Lab Report Methodology',
    subject: 'Organic Chemistry',
    description:
      'Write the experimental procedure and reagent safety summary before Wednesday lab.',
    studyDate: formatOffsetDate(5),
    priority: Priority.Low,
    completed: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'task-sample-5',
    title: 'Macroeconomics Policy Flashcards',
    subject: 'Economics',
    description:
      'Review 25 key terms covering central bank interest rates, inflation, and fiscal multipliers.',
    studyDate: formatOffsetDate(-1),
    priority: Priority.Medium,
    completed: true,
    createdAt: new Date().toISOString(),
  },
];
