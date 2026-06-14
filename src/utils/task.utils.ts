import { TASK_FILTER, TASK_STATUS } from "@/constants/task.constants";
import type { Task, TaskCounters, TaskFilter } from "@/types/task";
import { validateTaskTitle } from "@/utils/task.validation";

export function createTask(title: string, id: string, timestamp: string): Task {
  const validation = validateTaskTitle(title);

  if (validation.error !== null) {
    throw new Error(validation.error);
  }

  return {
    id,
    title: validation.value,
    status: TASK_STATUS.Active,
    createdAt: timestamp,
    updatedAt: timestamp,
  };
}

export function filterTasks(tasks: Task[], filter: TaskFilter): Task[] {
  if (filter === TASK_FILTER.All) {
    return tasks;
  }

  return tasks.filter((task) => task.status === filter);
}

export function getTaskCounters(tasks: Task[]): TaskCounters {
  const completed = tasks.filter(
    (task) => task.status === TASK_STATUS.Completed,
  ).length;

  return {
    active: tasks.length - completed,
    completed,
    total: tasks.length,
  };
}

export function updateTaskTitle(
  task: Task,
  title: string,
  timestamp: string,
): Task {
  const validation = validateTaskTitle(title);

  if (validation.error !== null) {
    throw new Error(validation.error);
  }

  return { ...task, title: validation.value, updatedAt: timestamp };
}

export function toggleTaskStatus(task: Task, timestamp: string): Task {
  return {
    ...task,
    status:
      task.status === TASK_STATUS.Active
        ? TASK_STATUS.Completed
        : TASK_STATUS.Active,
    updatedAt: timestamp,
  };
}
