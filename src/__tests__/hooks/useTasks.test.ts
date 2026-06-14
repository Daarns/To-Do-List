// @vitest-environment jsdom

import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { TASK_FILTER, TASK_STATUS } from "@/constants/task.constants";
import { useTasks } from "@/hooks/useTasks";

describe("useTasks", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.useFakeTimers();
    vi.stubGlobal("crypto", { randomUUID: () => "task-1" });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  it("manages the task lifecycle and persists changes", () => {
    const { result } = renderHook(() => useTasks());

    act(() => vi.runOnlyPendingTimers());
    expect(result.current.isHydrated).toBe(true);

    act(() => {
      expect(result.current.addTask("  Plan the week  ")).toBeNull();
    });
    expect(result.current.tasks).toHaveLength(1);
    expect(result.current.tasks[0]?.title).toBe("Plan the week");
    expect(result.current.counters.active).toBe(1);

    act(() => {
      expect(result.current.updateTitle("task-1", "Updated plan")).toBeNull();
    });
    act(() => result.current.toggleTask("task-1"));
    expect(result.current.tasks[0]).toMatchObject({
      status: TASK_STATUS.Completed,
      title: "Updated plan",
    });

    act(() => result.current.setFilter(TASK_FILTER.Completed));
    expect(result.current.filteredTasks).toHaveLength(1);

    act(() => result.current.deleteTask("task-1"));
    expect(result.current.tasks).toHaveLength(0);
    expect(result.current.deletedTask?.task.id).toBe("task-1");

    act(() => result.current.undoDelete());
    expect(result.current.tasks).toHaveLength(1);
    expect(localStorage.getItem("playful-tasks:data:v1")).toContain(
      "Updated plan",
    );
  });

  it("returns validation feedback without mutating tasks", () => {
    const { result } = renderHook(() => useTasks());
    act(() => vi.runOnlyPendingTimers());

    act(() => {
      expect(result.current.addTask("   ")).toBe("Enter a task title.");
    });
    expect(result.current.tasks).toEqual([]);
  });
});
