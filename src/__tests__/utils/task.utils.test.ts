import { describe, expect, it } from "vitest";

import { TASK_FILTER, TASK_STATUS } from "@/constants/task.constants";
import type { Task } from "@/types/task";
import {
  createTask,
  filterTasks,
  getTaskCounters,
  toggleTaskStatus,
  updateTaskTitle,
} from "@/utils/task.utils";

const ACTIVE_TASK: Task = {
  id: "task-active",
  title: "Active task",
  status: TASK_STATUS.Active,
  createdAt: "2026-06-14T00:00:00.000Z",
  updatedAt: "2026-06-14T00:00:00.000Z",
};

const COMPLETED_TASK: Task = {
  ...ACTIVE_TASK,
  id: "task-completed",
  title: "Completed task",
  status: TASK_STATUS.Completed,
};

describe("task utilities", () => {
  it("creates a normalized active task", () => {
    expect(
      createTask("  Plan the week  ", "task-1", "2026-06-14T00:00:00.000Z"),
    ).toEqual({
      id: "task-1",
      title: "Plan the week",
      status: TASK_STATUS.Active,
      createdAt: "2026-06-14T00:00:00.000Z",
      updatedAt: "2026-06-14T00:00:00.000Z",
    });
  });

  it("filters tasks by status", () => {
    expect(
      filterTasks([ACTIVE_TASK, COMPLETED_TASK], TASK_FILTER.Completed),
    ).toEqual([COMPLETED_TASK]);
  });

  it("derives task counters", () => {
    expect(getTaskCounters([ACTIVE_TASK, COMPLETED_TASK])).toEqual({
      active: 1,
      completed: 1,
      total: 2,
    });
  });

  it("updates and normalizes a task title", () => {
    expect(
      updateTaskTitle(
        ACTIVE_TASK,
        "  Updated title  ",
        "2026-06-14T01:00:00.000Z",
      ),
    ).toMatchObject({
      title: "Updated title",
      updatedAt: "2026-06-14T01:00:00.000Z",
    });
  });

  it("toggles a task status", () => {
    expect(
      toggleTaskStatus(ACTIVE_TASK, "2026-06-14T01:00:00.000Z"),
    ).toMatchObject({
      status: TASK_STATUS.Completed,
      updatedAt: "2026-06-14T01:00:00.000Z",
    });
  });
});
