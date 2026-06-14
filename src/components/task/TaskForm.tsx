"use client";

import { useState } from "react";

import { TASK_TITLE_MAX_LENGTH } from "@/constants/task.constants";
import { validateTaskTitle } from "@/utils/task.validation";

interface TaskFormProps {
  onAddTask: (title: string) => string | null;
}

export function TaskForm({ onAddTask }: TaskFormProps): React.JSX.Element {
  const [title, setTitle] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [profanityWarning, setProfanityWarning] = useState<string | null>(null);

  function handleChange(event: React.ChangeEvent<HTMLInputElement>): void {
    const newTitle = event.target.value;
    setTitle(newTitle);
    if (error !== null) setError(null);

    // Check for profanity warnings in real-time
    const validation = validateTaskTitle(newTitle);
    setProfanityWarning(validation.profanityWarning ?? null);
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    const nextError = onAddTask(title);
    setError(nextError);
    if (nextError === null) {
      setTitle("");
      setProfanityWarning(null);
    }
  }

  return (
    <div className="offset-card relative bg-surface p-4 sm:p-6">
      <span className="absolute -top-4 left-5 rotate-[-2deg] border-2 border-foreground bg-accent-violet px-3 py-1 text-xs font-black uppercase tracking-widest text-white">
        Quick add
      </span>
      <form
        className="mt-2 flex flex-col gap-3 sm:flex-row"
        onSubmit={handleSubmit}
        noValidate
      >
        <div className="flex-1">
          <label className="sr-only" htmlFor="task-title">
            What needs doing?
          </label>
          <input
            aria-describedby={error === null ? undefined : "task-title-error"}
            aria-invalid={error !== null}
            className="min-h-14 w-full border-2 border-foreground bg-background px-5 text-base font-bold placeholder:text-muted"
            id="task-title"
            maxLength={TASK_TITLE_MAX_LENGTH + 1}
            onChange={handleChange}
            placeholder="What needs doing?"
            value={title}
          />
          {error !== null ? (
            <p
              className="mt-2 text-sm font-black text-accent-violet"
              id="task-title-error"
              role="alert"
            >
              {error}
            </p>
          ) : null}
          {profanityWarning !== null ? (
            <p
              className="mt-2 text-sm font-semibold text-orange-500"
              role="status"
            >
              {profanityWarning}
            </p>
          ) : null}
        </div>
        <button
          className="min-h-14 border-2 border-foreground bg-foreground px-7 font-black uppercase tracking-wider text-background shadow-[4px_4px_0_var(--blue)] transition-transform hover:-translate-y-0.5"
          type="submit"
        >
          Add task
        </button>
      </form>
    </div>
  );
}
