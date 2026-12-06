import { FileWarning, RotateCcw, Stamp } from "lucide-react";
import { cn } from "@/lib/utils";
import type { CaseDefinition, GameState } from "@/game/types";

interface CaseClosureProps {
  def: CaseDefinition;
  state: GameState;
  onRestart: () => void;
}

export const CaseClosure = ({ def, state, onRestart }: CaseClosureProps) => {
  const ending = state.endingId ? def.endings[state.endingId] : undefined;
  if (!ending) return null;

  const indicted = ending.verdict === "indicted";

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="noir-scroll flex min-h-0 flex-1 flex-col overflow-y-auto p-5">
        <div className="relative border-b-2 border-border pb-4 pt-1">
          <p className="font-mono text-[9px] uppercase tracking-widest text-muted-foreground">
            Divisão de homicídios • encerrado às {state.clock}
          </p>
          <h2 className="mt-1 font-display text-[22px] font-extrabold leading-tight tracking-tight text-foreground">
            {ending.title}
          </h2>

          <span
            className={cn(
              "absolute right-0 top-0 flex animate-stamp-in items-center gap-1 border-2 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest",
              indicted
                ? "border-destructive text-destructive"
                : "border-border-strong text-muted-foreground",
            )}
          >
            <Stamp className="h-3 w-3" aria-hidden />
            {ending.stamp}
          </span>
        </div>

        <div className="my-5 flex flex-col gap-3">
          <p className="text-[13px] leading-relaxed text-muted-foreground">{ending.report}</p>

          {ending.lines.map((line) => (
            <div key={line.label} className="rounded-[2px] border border-border bg-card p-3">
              <span className="mb-1 block font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
                {line.label}
              </span>
              <span
                className={cn(
                  "font-sans text-[13px] font-semibold",
                  indicted ? "text-evidence" : "text-foreground",
                )}
              >
                {line.value}
              </span>
            </div>
          ))}
        </div>

        {!indicted ? (
          <p className="flex items-start gap-2 rounded-[2px] border border-destructive/40 bg-destructive-surface/60 p-3 font-mono text-[10px] uppercase leading-relaxed tracking-wider text-destructive">
            <FileWarning className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
            A verdade não basta sem prova. Reabra o caso e colete o que faltou antes de acusar.
          </p>
        ) : null}
      </div>

      <div className="shrink-0 border-t border-border bg-background/95 p-4">
        <button
          type="button"
          onClick={onRestart}
          className="flex h-11 w-full items-center justify-center gap-2 rounded-[2px] bg-primary font-mono text-xs font-bold uppercase tracking-wider text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <RotateCcw className="h-4 w-4" aria-hidden />
          Arquivar dossiê e reabrir o caso
        </button>
      </div>
    </div>
  );
};
