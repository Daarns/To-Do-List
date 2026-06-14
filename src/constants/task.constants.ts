export const TASK_STATUS = {
  Active: "active",
  Completed: "completed",
} as const;

export const TASK_FILTER = {
  All: "all",
  Active: "active",
  Completed: "completed",
} as const;

export const TASK_VIEW = {
  Cards: "cards",
  Kanban: "kanban",
} as const;

export const THEME_PREFERENCE = {
  Light: "light",
  Dark: "dark",
  System: "system",
} as const;

export const TASK_STORAGE_VERSION = 1 as const;
export const TASK_STORAGE_KEY = "playful-tasks:data:v1";
export const TASK_VIEW_STORAGE_KEY = "playful-tasks:view";
export const THEME_STORAGE_KEY = "playful-tasks:theme";
export const TASK_TITLE_MAX_LENGTH = 120;
export const UNDO_TIMEOUT_MS = 5_000;

// Brand & UI Text
export const APP_NAME = "Playful Tasks";
export const APP_TAGLINE =
  "Organize ur tasks effortlessly. Real-time sync, no accounts needed, just pure productivity—right in your browser.";
export const APP_ICON = "O";
export const APP_DESCRIPTION =
  "Manage tasks with instant synchronization, offline-first, and a playful interface designed for productivity.";
