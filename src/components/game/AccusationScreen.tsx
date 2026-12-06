import { useMemo, useState } from "react";
import { AlertTriangle, ChevronLeft, Gavel, ScanLine } from "lucide-react";
import { cn } from "@/lib/utils";
import { cast } from "@/game/cast";
import { suspicionOf } from "@/game/engine";
import type { CaseDefinition, GameState } from "@/game/types";
import { Avatar } from "./Avatar";
import { SuspicionMeter } from "./SuspicionMeter";

interface AccusationScreenProps {
  def: CaseDefinition;
  state: GameState;
  onCancel: () => void;
  onConfirm: (suspectId: string, evidenceId: string | null) => void;
}

export const AccusationScreen = ({
  def,
  state,
  onCancel,
  onConfirm,
}: AccusationScreenProps) => {
  const [suspectId, setSuspectId] = useState<string | null>(null);
  const [evidenceId, setEvidenceId] = useState<string | null>(null);
  const [armed, setArmed] = useState(false);

  const collected = useMemo(
    () => def.evidence.filter((item) => state.evidence.includes(item.id)),
    [def.evidence, state.evidence],
  );

  const confirm = () => {
    if (!suspectId) return;
    if (!armed) {
      setArmed(true);
      window.setTimeout(() => setArmed(false), 4000);
      return;
    }
    onConfirm(suspectId, evidenceId);
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex shrink-0 items-center gap-3 border-b border-border bg-card/70 px-3 py-2.5">
        <button
          type="button"
          onClick={onCancel}
          aria-label="Voltar para a investigação"
          className="-ml-1 flex h-8 w-8 items-center justify-center rounded-[2px] text-muted-foreground transition-colors hover:bg-surface-raised hover:text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden />
        </button>
        <span className="font-mono text-[10px] uppercase tracking-widest text-destructive">
          Encerramento da investigação
        </span>
      </div>

      <div className="noir-scroll flex min-h-0 flex-1 flex-col overflow-y-auto">
        <div className="border-b border-border p-4">
          <h2 className="font-display text-xl font-extrabold tracking-tight text-foreground">
            Quem você vai indiciar?
          </h2>
          <p className="mt-1 text-[12px] leading-relaxed text-muted-foreground">
            A acusação é definitiva: o inquérito é assinado com o que você tiver em mãos
            agora. Sem prova material, o caso vai para o arquivo.
          </p>
        </div>

        <div className="flex flex-col gap-2 p-4">
          <span className="font-mono text-[9px] uppercase tracking-widest text-muted-foreground">
            1. Acusado
          </span>
          {def.suspects.map((id) => {
            const character = cast[id];
            if (!character) return null;
            const selected = suspectId === id;

            return (
              <button
                key={id}
                type="button"
                onClick={() => setSuspectId(id)}
                className={cn(
                  "flex items-center gap-3 rounded-md border bg-card p-3 text-left transition-colors duration-fast focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                  selected
                    ? "border-destructive/70 bg-destructive-surface/60"
                    : "border-border hover:border-primary/50",
                )}
              >
                <Avatar character={character} size="sm" />
                <span className="flex min-w-0 flex-1 flex-col gap-1">
                  <span className="flex items-center gap-1.5">
                    <span className="truncate font-sans text-[13px] font-semibold text-foreground">
                      {character.name}
                    </span>
                    <span className="shrink-0 font-mono text-[9px] text-muted-foreground">
                      {character.role}
                    </span>
                  </span>
                  <SuspicionMeter value={suspicionOf(state, id)} compact />
                </span>
                <span
                  className={cn(
                    "shrink-0 font-mono text-[9px] uppercase tracking-wider",
                    selected ? "text-destructive" : "text-border-strong",
                  )}
                >
                  {selected ? "Selecionado" : "Acusar"}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-2 px-4 pb-4">
          <span className="font-mono text-[9px] uppercase tracking-widest text-muted-foreground">
            2. Prova decisiva ({collected.length} arquivada{collected.length === 1 ? "" : "s"})
          </span>

          {collected.length ? (
            collected.map((item) => {
              const selected = evidenceId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setEvidenceId(selected ? null : item.id)}
                  className={cn(
                    "flex items-start gap-2.5 rounded-md border border-l-2 bg-card p-3 text-left transition-colors duration-fast focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                    selected
                      ? "border-evidence/60 border-l-evidence bg-evidence-surface/60"
                      : "border-border border-l-border hover:border-evidence/40 hover:border-l-evidence/70",
                  )}
                >
                  <ScanLine
                    className={cn(
                      "mt-0.5 h-3.5 w-3.5 shrink-0",
                      selected ? "text-evidence" : "text-border-strong",
                    )}
                    aria-hidden
                  />
                  <span className="flex min-w-0 flex-col">
                    <span className="font-mono text-[9px] uppercase tracking-wider text-evidence">
                      {item.code}
                    </span>
                    <span className="font-sans text-[12px] font-semibold text-foreground">
                      {item.title}
                    </span>
                    <span className="mt-0.5 text-[11px] leading-relaxed text-muted-foreground">
                      {item.summary}
                    </span>
                  </span>
                </button>
              );
            })
          ) : (
            <p className="flex items-start gap-2 rounded-[2px] border border-destructive/40 bg-destructive-surface/60 p-3 font-mono text-[10px] uppercase leading-relaxed tracking-wider text-destructive">
              <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
              Nenhuma prova material no dossiê. A acusação não vai se sustentar.
            </p>
          )}
        </div>
      </div>

      <div className="shrink-0 border-t border-border bg-background/95 p-4">
        <button
          type="button"
          onClick={confirm}
          disabled={!suspectId}
          className={cn(
            "flex h-12 w-full items-center justify-center gap-2 rounded-[2px] border font-mono text-xs font-bold uppercase tracking-widest transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-destructive disabled:cursor-not-allowed disabled:opacity-40",
            armed
              ? "glow-danger border-destructive bg-destructive text-destructive-foreground"
              : "border-destructive/70 bg-destructive-surface/80 text-destructive hover:bg-destructive hover:text-destructive-foreground",
          )}
        >
          <Gavel className="h-4 w-4" aria-hidden />
          {armed ? "Clique de novo para assinar" : "Assinar acusação formal"}
        </button>
        <p className="mt-2 text-center font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
          {suspectId
            ? evidenceId
              ? "Prova anexada ao inquérito"
              : "Sem prova anexada"
            : "Escolha um acusado"}
        </p>
      </div>
    </div>
  );
};
