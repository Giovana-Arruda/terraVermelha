import { cn } from "@/lib/utils";
import type { Choice, Tone } from "@/game/types";

const toneLabel: Record<Tone, string> = {
  pressionar: "Pressionar",
  blefar: "Blefar",
  empatia: "Empatia",
  neutro: "Direto",
};

const toneStyle: Record<Tone, string> = {
  pressionar: "text-destructive border-destructive/40 group-hover:border-destructive/60",
  blefar: "text-terminal border-terminal/40 group-hover:border-terminal/60",
  empatia: "text-suspicion-low border-suspicion-low/40 group-hover:border-suspicion-low/60",
  neutro: "text-muted-foreground border-border group-hover:border-primary/50",
};

const markerStyle: Record<Tone, string> = {
  pressionar: "text-destructive",
  blefar: "text-terminal",
  empatia: "text-suspicion-low",
  neutro: "text-primary",
};

interface ChoiceTrayProps {
  choices: Choice[];
  onChoose: (choiceId: string) => void;
}

export const ChoiceTray = ({ choices, onChoose }: ChoiceTrayProps) => (
  <div className="animate-drawer-up shrink-0 border-t border-border bg-background/95 p-3 backdrop-blur">
    <div className="mb-2 flex items-center justify-between px-1">
      <span className="font-mono text-[9px] font-bold uppercase tracking-widest text-muted-foreground">
        Escolha a linha de interrogatório
      </span>
      <span className="font-mono text-[9px] uppercase tracking-wider text-primary/80">
        Sem volta
      </span>
    </div>

    <div className="flex flex-col gap-2">
      {choices.map((choice, index) => {
        const tone = choice.tone ?? "neutro";
        return (
          <button
            key={choice.id}
            type="button"
            onClick={() => onChoose(choice.id)}
            className="group flex min-h-[44px] w-full items-center justify-between gap-3 rounded-md border border-border bg-card px-3.5 py-2 text-left transition-all duration-fast hover:border-primary/60 hover:bg-surface-raised focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring active:scale-[0.99]"
          >
            <span className="flex items-start gap-2.5">
              <span
                className={cn(
                  "shrink-0 pt-0.5 font-mono text-xs font-bold",
                  markerStyle[tone],
                )}
              >
                [{index + 1}]
              </span>
              <span className="font-sans text-[13px] leading-snug text-card-foreground group-hover:text-foreground">
                {choice.label}
              </span>
            </span>
            <span
              className={cn(
                "shrink-0 rounded-[2px] border px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider transition-colors",
                toneStyle[tone],
              )}
            >
              {toneLabel[tone]}
            </span>
          </button>
        );
      })}
    </div>
  </div>
);
