// @vitest-environment jsdom

import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { AppShell } from "@/components/layout/AppShell";

describe("AppShell", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.useFakeTimers();
    vi.stubGlobal("crypto", { randomUUID: () => "task-1" });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  it("creates, completes, and filters a task", () => {
    render(<AppShell />);
    act(() => vi.runOnlyPendingTimers());

    fireEvent.change(screen.getByLabelText("What needs doing?"), {
      target: { value: "Ship the update" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Add task" }));

    expect(
      screen.getByRole("heading", { name: "Ship the update" }),
    ).toBeTruthy();
    expect(localStorage.getItem("playful-tasks:data:v1")).toContain(
      "Ship the update",
    );

    fireEvent.click(screen.getByRole("button", { name: "Complete" }));
    fireEvent.click(screen.getByRole("button", { name: "Done" }));

    expect(
      screen.getByRole("heading", { name: "Ship the update" }),
    ).toBeTruthy();
    expect(screen.getByRole("button", { name: "Reactivate" })).toBeTruthy();
  });
});
