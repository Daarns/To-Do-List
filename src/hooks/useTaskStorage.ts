"use client";

import { useCallback } from "react";

import { loadTasks, saveTasks } from "@/services/task-storage.service";
import type { Task, TaskStorageResult } from "@/types/task";

interface UseTaskStorageResult {
  load: () => TaskStorageResult;
  persist: (tasks: Task[]) => boolean;
}

export function useTaskStorage(): UseTaskStorageResult {
  const load = useCallback((): TaskStorageResult => {
    return loadTasks(window.localStorage);
  }, []);

  const persist = useCallback((tasks: Task[]): boolean => {
    return saveTasks(window.localStorage, tasks);
  }, []);

  return { load, persist };
}
