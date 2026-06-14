// @vitest-environment jsdom

import { describe, expect, it } from "vitest";

import { TASK_VIEW, THEME_PREFERENCE } from "@/constants/task.constants";
import {
  loadTaskView,
  loadThemePreference,
  saveTaskView,
  saveThemePreference,
} from "@/services/preference-storage.service";

describe("preference storage service", () => {
  it("loads only supported view values", () => {
    localStorage.setItem("playful-tasks:view", TASK_VIEW.Kanban);
    expect(loadTaskView(localStorage)).toBe(TASK_VIEW.Kanban);

    localStorage.setItem("playful-tasks:view", "unknown");
    expect(loadTaskView(localStorage)).toBe(TASK_VIEW.Cards);
  });

  it("loads only supported theme values", () => {
    localStorage.setItem("playful-tasks:theme", THEME_PREFERENCE.Dark);
    expect(loadThemePreference(localStorage)).toBe(THEME_PREFERENCE.Dark);

    localStorage.setItem("playful-tasks:theme", "unknown");
    expect(loadThemePreference(localStorage)).toBe(THEME_PREFERENCE.System);
  });

  it("saves view and theme preferences", () => {
    expect(saveTaskView(localStorage, TASK_VIEW.Kanban)).toBe(true);
    expect(saveThemePreference(localStorage, THEME_PREFERENCE.Light)).toBe(
      true,
    );
    expect(localStorage.getItem("playful-tasks:view")).toBe(TASK_VIEW.Kanban);
    expect(localStorage.getItem("playful-tasks:theme")).toBe(
      THEME_PREFERENCE.Light,
    );
  });
});
