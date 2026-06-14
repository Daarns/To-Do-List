import { describe, expect, it, vi } from "vitest";

import { TASK_STORAGE_KEY } from "@/constants/task.constants";
import { loadTasks, saveTasks } from "@/services/task-storage.service";
import type { Task } from "@/types/task";

function createStorage(initialValue: string | null = null): Storage {
  let value = initialValue;

  return {
    clear: vi.fn(() => {
      value = null;
    }),
    getItem: vi.fn(() => value),
    key: vi.fn(() => null),
    get length() {
      return value === null ? 0 : 1;
    },
    removeItem: vi.fn(() => {
      value = null;
    }),
    setItem: vi.fn((_key: string, nextValue: string) => {
      value = nextValue;
    }),
  };
}

const TASK: Task = {
  id: "task-1",
  title: "Plan the week",
  status: "active",
  createdAt: "2026-06-14T00:00:00.000Z",
  updatedAt: "2026-06-14T00:00:00.000Z",
};

describe("task storage service", () => {
  it("returns an empty list when storage has no data", () => {
    expect(loadTasks(createStorage())).toEqual({ issue: null, tasks: [] });
  });

  it("loads a valid versioned payload", () => {
    const storage = createStorage(
      JSON.stringify({ version: 1, tasks: [TASK] }),
    );

    expect(loadTasks(storage)).toEqual({ issue: null, tasks: [TASK] });
  });

  it("recovers from invalid JSON", () => {
    expect(loadTasks(createStorage("not-json"))).toEqual({
      issue: "read-failed",
      tasks: [],
    });
  });

  it("rejects a payload with an invalid schema", () => {
    const storage = createStorage(JSON.stringify({ version: 1, tasks: [{}] }));

    expect(loadTasks(storage)).toEqual({ issue: "invalid-data", tasks: [] });
  });

  it("returns a read failure when storage access throws", () => {
    const storage = createStorage();
    vi.mocked(storage.getItem).mockImplementation(() => {
      throw new Error("blocked");
    });

    expect(loadTasks(storage)).toEqual({ issue: "read-failed", tasks: [] });
  });

  it("saves tasks using the versioned storage key", () => {
    const storage = createStorage();

    expect(saveTasks(storage, [TASK])).toBe(true);
    expect(storage.setItem).toHaveBeenCalledWith(
      TASK_STORAGE_KEY,
      JSON.stringify({ version: 1, tasks: [TASK] }),
    );
  });

  it("returns false when storage write fails", () => {
    const storage = createStorage();
    vi.mocked(storage.setItem).mockImplementation(() => {
      throw new Error("quota exceeded");
    });

    expect(saveTasks(storage, [TASK])).toBe(false);
  });
});
