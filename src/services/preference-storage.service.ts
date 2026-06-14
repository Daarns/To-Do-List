import {
  TASK_VIEW,
  TASK_VIEW_STORAGE_KEY,
  THEME_PREFERENCE,
  THEME_STORAGE_KEY,
} from "@/constants/task.constants";
import type { TaskView, ThemePreference } from "@/types/task";

export function loadTaskView(storage: Storage): TaskView {
  try {
    const value = storage.getItem(TASK_VIEW_STORAGE_KEY);
    return value === TASK_VIEW.Kanban ? TASK_VIEW.Kanban : TASK_VIEW.Cards;
  } catch {
    return TASK_VIEW.Cards;
  }
}

export function saveTaskView(storage: Storage, view: TaskView): boolean {
  try {
    storage.setItem(TASK_VIEW_STORAGE_KEY, view);
    return true;
  } catch {
    return false;
  }
}

export function loadThemePreference(storage: Storage): ThemePreference {
  try {
    const value = storage.getItem(THEME_STORAGE_KEY);

    if (value === THEME_PREFERENCE.Light || value === THEME_PREFERENCE.Dark) {
      return value;
    }

    return THEME_PREFERENCE.System;
  } catch {
    return THEME_PREFERENCE.System;
  }
}

export function saveThemePreference(
  storage: Storage,
  theme: ThemePreference,
): boolean {
  try {
    storage.setItem(THEME_STORAGE_KEY, theme);
    return true;
  } catch {
    return false;
  }
}
