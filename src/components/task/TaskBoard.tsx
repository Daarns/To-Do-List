import { TaskCard } from "@/components/task/TaskCard";
import { TaskEmptyState } from "@/components/task/TaskEmptyState";
import { TaskFilters } from "@/components/task/TaskFilters";
import { TaskKanban } from "@/components/task/TaskKanban";
import { TASK_VIEW } from "@/constants/task.constants";
import type { Task, TaskFilter, TaskView } from "@/types/task";

interface TaskBoardProps {
  filter: TaskFilter;
  isHydrated: boolean;
  onDelete: (id: string) => void;
  onFilterChange: (filter: TaskFilter) => void;
  onToggle: (id: string) => void;
  onUpdateTitle: (id: string, title: string) => string | null;
  tasks: Task[];
  view: TaskView;
}

export function TaskBoard({
  filter,
  isHydrated,
  onDelete,
  onFilterChange,
  onToggle,
  onUpdateTitle,
  tasks,
  view,
}: TaskBoardProps): React.JSX.Element {
  return (
    <div>
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.2em] text-muted">
            Today&apos;s board
          </p>
          <h2 className="font-display mt-1 text-4xl font-semibold tracking-tight sm:text-5xl">
            Keep the momentum.
          </h2>
        </div>
        <TaskFilters filter={filter} onChange={onFilterChange} />
      </div>

      {!isHydrated ? (
        <div
          className="offset-card bg-surface p-8 text-center font-black"
          role="status"
        >
          Loading your local board...
        </div>
      ) : tasks.length === 0 ? (
        <TaskEmptyState filter={filter} />
      ) : view === TASK_VIEW.Kanban ? (
        <TaskKanban
          tasks={tasks}
          onDelete={onDelete}
          onToggle={onToggle}
          onUpdateTitle={onUpdateTitle}
        />
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {tasks.map((task, index) => (
            <TaskCard
              key={task.id}
              index={index + 1}
              task={task}
              onDelete={onDelete}
              onToggle={onToggle}
              onUpdateTitle={onUpdateTitle}
            />
          ))}
        </div>
      )}
    </div>
  );
}
