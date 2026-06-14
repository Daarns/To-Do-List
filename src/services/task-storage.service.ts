import {
  TASK_STORAGE_KEY,
  TASK_STORAGE_VERSION,
} from "@/constants/task.constants";
import type { Task, TaskStoragePayload, TaskStorageResult } from "@/types/task";
import { isTaskStoragePayload } from "@/utils/task.validation";

export function loadTasks(storage: Storage): TaskStorageResult {
  try {
    const serializedTasks = storage.getItem(TASK_STORAGE_KEY);

    if (serializedTasks === null) {
      return { issue: null, tasks: [] };
    }

    const parsedTasks: unknown = JSON.parse(serializedTasks);

    if (!isTaskStoragePayload(parsedTasks)) {
      return { issue: "invalid-data", tasks: [] };
    }

    return { issue: null, tasks: parsedTasks.tasks };
  } catch {
    return { issue: "read-failed", tasks: [] };
  }
}

export function saveTasks(storage: Storage, tasks: Task[]): boolean {
  const payload: TaskStoragePayload = {
    version: TASK_STORAGE_VERSION,
    tasks,
  };

  try {
    storage.setItem(TASK_STORAGE_KEY, JSON.stringify(payload));
    return true;
  } catch {
    return false;
  }
}
