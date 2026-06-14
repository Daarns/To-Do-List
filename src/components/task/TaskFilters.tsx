import { TASK_FILTER } from "@/constants/task.constants";
import type { TaskFilter } from "@/types/task";

interface TaskFiltersProps {
  filter: TaskFilter;
  onChange: (filter: TaskFilter) => void;
}

const FILTERS = [
  { label: "All", value: TASK_FILTER.All },
  { label: "Active", value: TASK_FILTER.Active },
  { label: "Done", value: TASK_FILTER.Completed },
] as const;

export function TaskFilters({
  filter,
  onChange,
}: TaskFiltersProps): React.JSX.Element {
  return (
    <div className="flex gap-2" aria-label="Filter tasks">
      {FILTERS.map((option) => (
        <button
          className={`min-h-11 border-2 border-foreground px-4 text-sm font-black ${filter === option.value ? "bg-foreground text-background" : "bg-surface"}`}
          type="button"
          aria-pressed={filter === option.value}
          key={option.value}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
