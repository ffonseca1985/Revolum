export interface StepBarProps {
  /** 1-based current step. */
  current: number;
  total: number;
}

/** Steps of a lesson. Shows segments and says "Passo X de Y" in text; no timer, no countdown (I27). */
export function StepBar({ current, total }: StepBarProps) {
  const safeTotal = Math.max(1, Math.floor(total));
  const safeCurrent = Math.min(Math.max(1, Math.floor(current)), safeTotal);
  return (
    <div className="flex flex-col gap-1">
      <p className="text-base text-muted">
        Passo {safeCurrent} de {safeTotal}
      </p>
      <ol aria-hidden="true" className="flex gap-1">
        {Array.from({ length: safeTotal }, (_, index) => (
          <li key={index} className={`h-2 flex-1 rounded-full ${index < safeCurrent ? "bg-primary" : "bg-primary-soft"}`} />
        ))}
      </ol>
    </div>
  );
}
