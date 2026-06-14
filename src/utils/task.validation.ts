import {
  TASK_STATUS,
  TASK_STORAGE_VERSION,
  TASK_TITLE_MAX_LENGTH,
} from "@/constants/task.constants";
import type { Task, TaskStoragePayload } from "@/types/task";
import { checkProfanity } from "./profanity.filter";

export interface TaskTitleValidationResult {
  error: string | null;
  value: string;
  profanityWarning?: string | null;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isIsoDate(value: unknown): value is string {
  return (
    typeof value === "string" &&
    Number.isFinite(Date.parse(value)) &&
    new Date(value).toISOString() === value
  );
}

export function validateTaskTitle(title: string): TaskTitleValidationResult {
  const value = title.trim();

  if (value.length === 0) {
    return { error: "Enter a task title.", value, profanityWarning: null };
  }

  if (value.length > TASK_TITLE_MAX_LENGTH) {
    return {
      error: `Keep the title under ${TASK_TITLE_MAX_LENGTH} characters.`,
      value,
      profanityWarning: null,
    };
  }

  // Check for profanity
  const profanityCheck = checkProfanity(value);
  let profanityWarning: string | null = null;

  if (profanityCheck.hasProfanity) {
    profanityWarning = `⚠️ Task mengandung kata yang tidak sesuai: ${profanityCheck.foundWords.join(", ")}`;
  }

  return { error: null, value, profanityWarning };
}

export function isTask(value: unknown): value is Task {
  if (!isRecord(value)) {
    return false;
  }

  const hasValidStatus =
    value.status === TASK_STATUS.Active ||
    value.status === TASK_STATUS.Completed;

  return (
    typeof value.id === "string" &&
    value.id.length > 0 &&
    typeof value.title === "string" &&
    validateTaskTitle(value.title).error === null &&
    hasValidStatus &&
    isIsoDate(value.createdAt) &&
    isIsoDate(value.updatedAt)
  );
}

export function isTaskStoragePayload(
  value: unknown,
): value is TaskStoragePayload {
  return (
    isRecord(value) &&
    value.version === TASK_STORAGE_VERSION &&
    Array.isArray(value.tasks) &&
    value.tasks.every(isTask)
  );
}
