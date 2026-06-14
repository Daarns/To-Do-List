"use client";

import { useCallback, useEffect, useState } from "react";

import { TASK_VIEW } from "@/constants/task.constants";
import {
  loadTaskView,
  saveTaskView,
} from "@/services/preference-storage.service";
import type { TaskView } from "@/types/task";

interface UseTaskViewResult {
  setView: (view: TaskView) => void;
  view: TaskView;
}

export function useTaskView(): UseTaskViewResult {
  const [view, setViewState] = useState<TaskView>(TASK_VIEW.Cards);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setViewState(loadTaskView(window.localStorage));
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  const setView = useCallback((nextView: TaskView): void => {
    setViewState(nextView);
    saveTaskView(window.localStorage, nextView);
  }, []);

  return { setView, view };
}
