import { cn } from "@/lib/utils";

const SEGMENTS = 10;

interface SuspicionMeterProps {
  value: number;
  label?: string;
  compact?: boolean;
}

/** Barra segmentada de paranoia: quanto mais alto, mais perto do carmim. */
export const SuspicionMeter = ({
  value,
  label = "Nível de paranoia",
  compact = false,
}: SuspicionMeterProps) => {
  const filled = Math.max(0, Math.min(SEGMENTS, Math.round(value / 10)));
  const critical = value >= 70;
  const warm = value >= 40;

  const statusLabel = critical ? "Crítico" : warm ? "Elevado" : "Baixo";

  return (
    <div className="flex select-none items-center justify-between gap-3 font-mono">
      {!compact ? (
        <span className="flex items-center gap-2 text-[9px] uppercase tracking-widest text-muted-foreground">
          {label}
          <span
            className={cn(
              "text-[10px] font-bold",
              critical
                ? "text-destructive"
                : warm
                  ? "text-primary"
                  : "text-suspicion-low",
            )}
          >
            {statusLabel}
          </span>
        </span>
      ) : null}

      <span className="flex h-2 flex-1 items-center gap-1" aria-hidden>
        {Array.from({ length: SEGMENTS }).map((_, index) => (
          <span
            key={index}
            className={cn(
              "h-full flex-1 rounded-[1px]",
              index < filled
                ? critical
                  ? "bg-destructive"
                  : "bg-primary"
                : "bg-border",
            )}
          />
        ))}
      </span>
    </div>
  );
};
