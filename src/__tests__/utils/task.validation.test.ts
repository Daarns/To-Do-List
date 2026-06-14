import { describe, expect, it } from "vitest";

import { TASK_TITLE_MAX_LENGTH } from "@/constants/task.constants";
import {
  isTaskStoragePayload,
  validateTaskTitle,
} from "@/utils/task.validation";

describe("validateTaskTitle", () => {
  it("trims a valid task title", () => {
    expect(validateTaskTitle("  Plan the week  ")).toEqual({
      error: null,
      value: "Plan the week",
      profanityWarning: null,
    });
  });

  it("rejects a whitespace-only task title", () => {
    expect(validateTaskTitle("   ").error).toBe("Enter a task title.");
  });

  it("rejects a title over the maximum length", () => {
    const title = "a".repeat(TASK_TITLE_MAX_LENGTH + 1);

    expect(validateTaskTitle(title).error).toContain(
      String(TASK_TITLE_MAX_LENGTH),
    );
  });
});

describe("isTaskStoragePayload", () => {
  const validTask = {
    id: "task-1",
    title: "Plan the week",
    status: "active",
    createdAt: "2026-06-14T00:00:00.000Z",
    updatedAt: "2026-06-14T00:00:00.000Z",
  };

  it("accepts a valid versioned payload", () => {
    expect(isTaskStoragePayload({ version: 1, tasks: [validTask] })).toBe(true);
  });

  it("rejects an unsupported storage version", () => {
    expect(isTaskStoragePayload({ version: 2, tasks: [validTask] })).toBe(
      false,
    );
  });

  it("rejects a task with an invalid field", () => {
    expect(
      isTaskStoragePayload({
        version: 1,
        tasks: [{ ...validTask, status: "archived" }],
      }),
    ).toBe(false);
  });
});
