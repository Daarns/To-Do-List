import { TASK_FILTER } from "@/constants/task.constants";
import type { TaskFilter } from "@/types/task";

interface TaskEmptyStateProps {
  filter: TaskFilter;
}

const EMPTY_COPY = {
  [TASK_FILTER.All]: [
    "Your board is wide open.",
    "Add the first task above and give your day a direction.",
  ],
  [TASK_FILTER.Active]: [
    "Nothing is waiting.",
    "Every task is complete, or your next task has not arrived yet.",
  ],
  [TASK_FILTER.Completed]: [
    "No wins logged yet.",
    "Complete a task and it will show up here.",
  ],
} as const;

export function TaskEmptyState({
  filter,
}: TaskEmptyStateProps): React.JSX.Element {
  const [title, message] = EMPTY_COPY[filter];
  return (
    <div className="offset-card bg-surface p-8 text-center sm:p-12">
      <span className="font-display mx-auto grid size-16 rotate-[-4deg] place-items-center border-2 border-foreground bg-accent-yellow text-3xl font-semibold text-black">
        +
      </span>
      <h3 className="font-display mt-6 text-3xl font-semibold">{title}</h3>
      <p className="mx-auto mt-3 max-w-md font-semibold leading-7 text-muted">
        {message}
      </p>
    </div>
  );
}
