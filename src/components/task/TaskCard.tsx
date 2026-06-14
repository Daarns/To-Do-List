"use client";

import { useState } from "react";

import { TASK_STATUS, TASK_TITLE_MAX_LENGTH } from "@/constants/task.constants";
import type { Task } from "@/types/task";

interface TaskCardProps {
  index: number;
  onDelete: (id: string) => void;
  onToggle: (id: string) => void;
  onUpdateTitle: (id: string, title: string) => string | null;
  task: Task;
}

export function TaskCard({
  index,
  onDelete,
  onToggle,
  onUpdateTitle,
  task,
}: TaskCardProps): React.JSX.Element {
  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(task.title);
  const [error, setError] = useState<string | null>(null);
  const isCompleted = task.status === TASK_STATUS.Completed;
  const accent =
    index % 3 === 1
      ? "bg-accent-yellow text-black"
      : index % 3 === 2
        ? "bg-accent-blue text-white"
        : "bg-accent-violet text-white";

  function submitEdit(event: React.FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    const nextError = onUpdateTitle(task.id, draftTitle);
    setError(nextError);
    if (nextError === null) setIsEditing(false);
  }

  return (
    <article className="offset-card group min-h-64 bg-surface p-5 transition-transform duration-200 hover:-translate-y-1">
      <div className="flex items-start justify-between gap-4">
        <span
          className={`font-display grid size-11 shrink-0 place-items-center rounded-full border-2 border-foreground text-lg font-semibold ${accent}`}
        >
          {String(index).padStart(2, "0")}
        </span>
        <span className="border-2 border-foreground bg-background px-2 py-1 text-xs font-black uppercase tracking-widest">
          {isCompleted ? "Done" : "To do"}
        </span>
      </div>

      {isEditing ? (
        <form className="mt-7" onSubmit={submitEdit}>
          <label className="sr-only" htmlFor={`edit-${task.id}`}>
            Edit task title
          </label>
          <input
            autoFocus
            className="min-h-12 w-full border-2 border-foreground bg-background px-3 font-bold"
            id={`edit-${task.id}`}
            maxLength={TASK_TITLE_MAX_LENGTH + 1}
            onChange={(event) => setDraftTitle(event.target.value)}
            value={draftTitle}
          />
          {error !== null ? (
            <p
              className="mt-2 text-sm font-black text-accent-violet"
              role="alert"
            >
              {error}
            </p>
          ) : null}
          <div className="mt-3 flex gap-2">
            <button
              className="min-h-11 border-2 border-foreground bg-foreground px-3 font-black text-background"
              type="submit"
            >
              Save
            </button>
            <button
              className="min-h-11 border-2 border-foreground bg-surface px-3 font-black"
              type="button"
              onClick={() => {
                setDraftTitle(task.title);
                setError(null);
                setIsEditing(false);
              }}
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <h3
          className={`font-display mt-8 break-words text-3xl font-medium leading-tight ${isCompleted ? "line-through decoration-4 decoration-accent-violet" : ""}`}
        >
          {task.title}
        </h3>
      )}

      <div className="mt-8 flex flex-wrap items-center gap-2 border-t-2 border-foreground pt-4 text-sm font-black">
        <button
          className="min-h-11 border-2 border-foreground bg-background px-3"
          type="button"
          onClick={() => onToggle(task.id)}
        >
          {isCompleted ? "Reactivate" : "Complete"}
        </button>
        <button
          className="min-h-11 border-2 border-foreground bg-background px-3"
          type="button"
          onClick={() => setIsEditing(true)}
        >
          Edit
        </button>
        <button
          className="ml-auto min-h-11 border-2 border-foreground bg-surface-muted px-3"
          type="button"
          onClick={() => onDelete(task.id)}
          aria-label={`Delete ${task.title}`}
        >
          Delete
        </button>
      </div>
    </article>
  );
}
