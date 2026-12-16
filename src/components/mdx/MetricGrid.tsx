const COLUMN_CLASS: Record<2 | 3 | 4, string> = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
};

export type MetricItem = {
  label: string;
  value: string;
  unit?: string;
  delta?: string;
};

export function MetricGrid({
  items,
  columns = 3,
}: {
  items: MetricItem[];
  columns?: 2 | 3 | 4;
}) {
  return (
    <div
      className={`my-6 grid grid-cols-1 gap-3 ${COLUMN_CLASS[columns] ?? COLUMN_CLASS[3]}`}
    >
      {items.map((item) => (
        <div
          key={item.label}
          className="relative rounded-none border border-hairline bg-surface p-4"
        >
          <span
            aria-hidden="true"
            className="absolute left-0 top-0 h-0.5 w-6 bg-accent"
          />
          <div className="font-mono text-[11px] uppercase tracking-widest text-ink-muted">
            {item.label}
          </div>
          <div className="mt-2 flex flex-wrap items-baseline gap-x-1.5 gap-y-1">
            <span className="text-2xl font-bold tabular-nums text-ink">
              {item.value}
            </span>
            {item.unit ? (
              <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                {item.unit}
              </span>
            ) : null}
            {item.delta ? (
              <span className="ml-auto border border-signal/30 bg-signal/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-signal">
                {item.delta}
              </span>
            ) : null}
          </div>
        </div>
      ))}
    </div>
  );
}

export default MetricGrid;
