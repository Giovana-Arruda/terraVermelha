import { AlertTriangle, FolderOpen, RotateCcw, ShieldAlert } from "lucide-react";
import { cn } from "@/lib/utils";
import { cast } from "@/game/cast";
import { latestEntry, pendingCount } from "@/game/engine";
import type { CaseDefinition, GameState } from "@/game/types";
import { Avatar } from "./Avatar";

interface ContactListProps {
  def: CaseDefinition;
  state: GameState;
  displayName: string;
  onOpenThread: (thread: string) => void;
  onOpenDossier: () => void;
  onRestart: () => void;
}

export const ContactList = ({
  def,
  state,
  displayName,
  onOpenThread,
  onOpenDossier,
  onRestart,
}: ContactListProps) => (
  <div className="noir-scroll flex-1 overflow-y-auto">
    <div className="border-b border-border bg-card/50 p-4">
      <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-primary/80">
        Inquérito {def.id === "linha-morta" ? "91/24" : "aberto"}
      </p>
      <h1 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-foreground">
        {def.title}
      </h1>
      <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">
        {def.tagline}
      </p>
      <p className="mt-3 border-l-2 border-l-primary/60 pl-2.5 text-[11px] leading-relaxed text-muted-foreground">
        {def.briefing}
      </p>

      <div className="mt-4 flex items-center justify-between font-mono text-[9px] uppercase tracking-widest text-muted-foreground">
        <span>Detetive • {displayName}</span>
        <span>
          {state.clock} • {def.weather}
        </span>
      </div>
    </div>

    <div className="flex items-center justify-between px-4 pb-1 pt-4">
      <span className="font-mono text-[9px] uppercase tracking-widest text-muted-foreground">
        Linhas abertas ({state.unlockedThreads.length})
      </span>
      <button
        type="button"
        onClick={onOpenDossier}
        className="flex items-center gap-1.5 rounded-[2px] border border-border px-2 py-1 font-mono text-[9px] uppercase tracking-wider text-muted-foreground transition-colors hover:border-evidence/50 hover:text-evidence focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
      >
        <FolderOpen className="h-3 w-3" aria-hidden />
        Dossiê ({state.evidence.length}/{def.evidence.length})
      </button>
    </div>

    <ul>
      {state.unlockedThreads.map((thread) => {
        const character = cast[thread];
        if (!character) return null;

        const entry = latestEntry(state, thread);
        const pending = pendingCount(state, def, thread);

        return (
          <li key={thread}>
            <button
              type="button"
              onClick={() => onOpenThread(thread)}
              className={cn(
                "group relative flex w-full items-center gap-3 border-b border-border/70 px-4 py-3 text-left transition-colors duration-fast hover:bg-card focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                pending > 0 && "bg-card/60",
              )}
            >
              <span
                className={cn(
                  "absolute inset-y-0 left-0 w-[2px] bg-transparent transition-colors group-hover:bg-primary",
                  pending > 0 && "bg-primary",
                )}
                aria-hidden
              />

              <Avatar character={character} showStatus />

              <span className="flex min-w-0 flex-1 flex-col">
                <span className="flex items-center justify-between gap-2">
                  <span className="flex min-w-0 items-center gap-1.5">
                    <span className="truncate font-sans text-sm font-semibold text-foreground">
                      {character.name}
                    </span>
                    <span className="shrink-0 font-mono text-[9px] font-normal text-muted-foreground">
                      {character.role}
                    </span>
                  </span>
                  <span className="shrink-0 font-mono text-[10px] text-muted-foreground">
                    {entry?.clock ?? "--:--"}
                  </span>
                </span>
                <span className="mt-0.5 truncate text-xs text-muted-foreground">
                  {entry ? entry.text : character.intro}
                </span>
              </span>

              {pending > 0 ? (
                <span className="flex shrink-0 flex-col items-end gap-1">
                  <span className="flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-primary px-1 font-mono text-[10px] font-bold text-primary-foreground">
                    {pending}
                  </span>
                  <span className="flex items-center gap-0.5 font-mono text-[8px] font-bold uppercase tracking-wider text-destructive">
                    <AlertTriangle className="h-2.5 w-2.5" aria-hidden />
                    Alerta
                  </span>
                </span>
              ) : (
                <span className="shrink-0 font-mono text-[8px] uppercase tracking-wider text-border-strong">
                  Lida
                </span>
              )}
            </button>
          </li>
        );
      })}
    </ul>

    {state.status === "accusation" ? (
      <div className="m-4 flex items-start gap-2 rounded-[2px] border border-destructive/40 bg-destructive-surface/70 p-3">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-destructive" aria-hidden />
        <p className="font-mono text-[10px] leading-relaxed uppercase tracking-wider text-destructive">
          Investigação pronta para encerrar. Revise o dossiê e assine a acusação antes que o
          amanhecer chegue.
        </p>
      </div>
    ) : null}

    <div className="flex items-center justify-between gap-3 p-4">
      <span className="font-mono text-[9px] uppercase tracking-widest text-muted-foreground">
        {state.flags.length} marcas no caso
      </span>
      <button
        type="button"
        onClick={onRestart}
        className="flex items-center gap-1.5 rounded-[2px] border border-border px-2 py-1 font-mono text-[9px] uppercase tracking-wider text-muted-foreground transition-colors hover:border-destructive/50 hover:text-destructive focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
      >
        <RotateCcw className="h-3 w-3" aria-hidden />
        Reabrir do zero
      </button>
    </div>
  </div>
);
