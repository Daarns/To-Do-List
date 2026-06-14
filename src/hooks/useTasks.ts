"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { TASK_FILTER, UNDO_TIMEOUT_MS } from "@/constants/task.constants";
import { useTaskStorage } from "@/hooks/useTaskStorage";
import type {
  DeletedTaskSnapshot,
  Task,
  TaskFilter,
  TaskStorageIssue,
} from "@/types/task";
import {
  createTask,
  filterTasks,
  getTaskCounters,
  toggleTaskStatus,
  updateTaskTitle,
} from "@/utils/task.utils";
import { validateTaskTitle } from "@/utils/task.validation";

interface UseTasksResult {
  addTask: (title: string) => string | null;
  counters: ReturnType<typeof getTaskCounters>;
  deleteTask: (id: string) => void;
  deletedTask: DeletedTaskSnapshot | null;
  filter: TaskFilter;
  filteredTasks: Task[];
  isHydrated: boolean;
  issue: TaskStorageIssue | null;
  setFilter: (filter: TaskFilter) => void;
  tasks: Task[];
  toggleTask: (id: string) => void;
  undoDelete: () => void;
  updateTitle: (id: string, title: string) => string | null;
}

export function useTasks(): UseTasksResult {
  const { load, persist } = useTaskStorage();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<TaskFilter>(TASK_FILTER.All);
  const [issue, setIssue] = useState<TaskStorageIssue | null>(null);
  const [isHydrated, setIsHydrated] = useState(false);
  const [deletedTask, setDeletedTask] = useState<DeletedTaskSnapshot | null>(
    null,
  );
  const undoTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      const result = load();
      setTasks(result.tasks);
      setIssue(result.issue);
      setIsHydrated(true);
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [load]);

  useEffect(() => {
    return () => {
      if (undoTimeoutRef.current !== null) {
        window.clearTimeout(undoTimeoutRef.current);
      }
    };
  }, []);

  const commitTasks = useCallback(
    (nextTasks: Task[]): void => {
      setTasks(nextTasks);
      setIssue(persist(nextTasks) ? null : "save-failed");
    },
    [persist],
  );

  const addTask = useCallback(
    (title: string): string | null => {
      const validation = validateTaskTitle(title);
      if (validation.error !== null) return validation.error;

      const now = new Date().toISOString();
      commitTasks([
        createTask(validation.value, crypto.randomUUID(), now),
        ...tasks,
      ]);
      return null;
    },
    [commitTasks, tasks],
  );

  const updateTitle = useCallback(
    (id: string, title: string): string | null => {
      const validation = validateTaskTitle(title);
      if (validation.error !== null) return validation.error;

      const now = new Date().toISOString();
      commitTasks(
        tasks.map((task) =>
          task.id === id ? updateTaskTitle(task, validation.value, now) : task,
        ),
      );
      return null;
    },
    [commitTasks, tasks],
  );

  const toggleTask = useCallback(
    (id: string): void => {
      const now = new Date().toISOString();
      commitTasks(
        tasks.map((task) =>
          task.id === id ? toggleTaskStatus(task, now) : task,
        ),
      );
    },
    [commitTasks, tasks],
  );

  const deleteTask = useCallback(
    (id: string): void => {
      const index = tasks.findIndex((task) => task.id === id);
      const task = tasks[index];
      if (index < 0 || task === undefined) return;

      if (undoTimeoutRef.current !== null) {
        window.clearTimeout(undoTimeoutRef.current);
      }

      setDeletedTask({ index, task });
      commitTasks(tasks.filter((currentTask) => currentTask.id !== id));
      undoTimeoutRef.current = window.setTimeout(() => {
        setDeletedTask(null);
        undoTimeoutRef.current = null;
      }, UNDO_TIMEOUT_MS);
    },
    [commitTasks, tasks],
  );

  const undoDelete = useCallback((): void => {
    if (deletedTask === null) return;

    if (undoTimeoutRef.current !== null) {
      window.clearTimeout(undoTimeoutRef.current);
      undoTimeoutRef.current = null;
    }

    const nextTasks = [...tasks];
    nextTasks.splice(deletedTask.index, 0, deletedTask.task);
    commitTasks(nextTasks);
    setDeletedTask(null);
  }, [commitTasks, deletedTask, tasks]);

  const filteredTasks = useMemo(
    () => filterTasks(tasks, filter),
    [filter, tasks],
  );
  const counters = useMemo(() => getTaskCounters(tasks), [tasks]);

  return {
    addTask,
    counters,
    deleteTask,
    deletedTask,
    filter,
    filteredTasks,
    isHydrated,
    issue,
    setFilter,
    tasks,
    toggleTask,
    undoDelete,
    updateTitle,
  };
}
