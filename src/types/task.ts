import type {
  TASK_FILTER,
  TASK_STATUS,
  TASK_STORAGE_VERSION,
  TASK_VIEW,
  THEME_PREFERENCE,
} from "@/constants/task.constants";

export type TaskStatus = (typeof TASK_STATUS)[keyof typeof TASK_STATUS];

export type TaskFilter = (typeof TASK_FILTER)[keyof typeof TASK_FILTER];

export type TaskView = (typeof TASK_VIEW)[keyof typeof TASK_VIEW];

export type ThemePreference =
  (typeof THEME_PREFERENCE)[keyof typeof THEME_PREFERENCE];

export interface Task {
  id: string;
  title: string;
  status: TaskStatus;
  createdAt: string;
  updatedAt: string;
}

export interface TaskStoragePayload {
  version: typeof TASK_STORAGE_VERSION;
  tasks: Task[];
}

export interface TaskCounters {
  active: number;
  completed: number;
  total: number;
}

export type TaskStorageIssue = "read-failed" | "save-failed" | "invalid-data";

export interface TaskStorageResult {
  issue: TaskStorageIssue | null;
  tasks: Task[];
}

export interface DeletedTaskSnapshot {
  index: number;
  task: Task;
}
