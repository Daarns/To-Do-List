import type { TaskCounters as TaskCountersData } from "@/types/task";

interface TaskCountersProps {
  counters: TaskCountersData;
}

export function TaskCounters({
  counters,
}: TaskCountersProps): React.JSX.Element {
  const items = [
    {
      label: "All",
      value: counters.total,
      accent: "bg-accent-yellow text-black",
    },
    {
      label: "Active",
      value: counters.active,
      accent: "bg-accent-blue text-white",
    },
    {
      label: "Done",
      value: counters.completed,
      accent: "bg-accent-violet text-white",
    },
  ] as const;

  return (
    <dl className="grid min-w-64 grid-cols-3 overflow-hidden border-2 border-foreground bg-surface shadow-[6px_6px_0_var(--ink)]">
      {items.map((counter) => (
        <div
          className="border-r-2 border-foreground p-3 text-center last:border-r-0 sm:p-4"
          key={counter.label}
        >
          <dt className="text-xs font-black uppercase tracking-widest text-muted">
            {counter.label}
          </dt>
          <dd
            className={`font-display mx-auto mt-2 grid size-12 place-items-center rounded-full border-2 border-foreground text-xl font-semibold ${counter.accent}`}
          >
            {String(counter.value).padStart(2, "0")}
          </dd>
        </div>
      ))}
    </dl>
  );
}
