import { useEffect, useMemo, useRef } from "react";
import { ChevronLeft, FolderOpen, Lock } from "lucide-react";
import { cast } from "@/game/cast";
import { availableChoices, getCurrentNode, suspicionOf } from "@/game/engine";
import type { CaseDefinition, Evidence, GameState } from "@/game/types";
import type { SfxName } from "@/hooks/useSfx";
import { useMessagePacer } from "@/hooks/useMessagePacer";
import { Avatar } from "./Avatar";
import { ChoiceTray } from "./ChoiceTray";
import { MessageBubble } from "./MessageBubble";
import { SuspicionMeter } from "./SuspicionMeter";
import { TimeSeparator } from "./TimeSeparator";
import { TypingIndicator } from "./TypingIndicator";

interface ChatThreadProps {
  def: CaseDefinition;
  state: GameState;
  thread: string;
  onBack: () => void;
  onReveal: (thread: string) => void;
  onChoose: (thread: string, choiceId: string) => void;
  onInspect: (evidence: Evidence) => void;
  onOpenDossier: () => void;
  play: (name: SfxName) => void;
}

export const ChatThread = ({
  def,
  state,
  thread,
  onBack,
  onReveal,
  onChoose,
  onInspect,
  onOpenDossier,
  play,
}: ChatThreadProps) => {
  const character = cast[thread];
  const entries = useMemo(() => state.transcripts[thread] ?? [], [state.transcripts, thread]);
  const evidenceById = useMemo(
    () => new Map(def.evidence.map((item) => [item.id, item])),
    [def.evidence],
  );

  const { typing } = useMessagePacer(def, state, thread, onReveal);

  const scrollRef = useRef<HTMLDivElement>(null);
  const lastCount = useRef(entries.length);

  useEffect(() => {
    lastCount.current = state.transcripts[thread]?.length ?? 0;
  }, [state.transcripts, thread]);

  useEffect(() => {
    if (entries.length > lastCount.current) {
      const last = entries[entries.length - 1];
      if (last && !last.system) {
        play(last.from === "player" ? "enviada" : "recebida");
        if (last.evidenceId) play("evidencia");
      }
    }
    lastCount.current = entries.length;
  }, [entries, play]);

  useEffect(() => {
    const element = scrollRef.current;
    if (!element) return;
    element.scrollTo({ top: element.scrollHeight, behavior: "smooth" });
  }, [entries.length, typing]);

  const choices = availableChoices(state, def, thread);
  const node = getCurrentNode(state, def, thread);
  const suspicion = suspicionOf(state, thread);

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="shrink-0 border-b border-border bg-card/70 backdrop-blur">
        <div className="flex items-center gap-3 px-3 py-2.5">
          <button
            type="button"
            onClick={onBack}
            aria-label="Voltar para as linhas abertas"
            className="-ml-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-[2px] text-muted-foreground transition-colors hover:bg-surface-raised hover:text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden />
          </button>

          {character ? <Avatar character={character} size="sm" showStatus /> : null}

          <div className="flex min-w-0 flex-1 flex-col">
            <span className="flex items-center gap-1.5">
              <span className="truncate font-sans text-sm font-semibold text-foreground">
                {character?.name ?? thread}
              </span>
              <span className="shrink-0 font-mono text-[9px] text-muted-foreground">
                {character?.role}
              </span>
            </span>
            <span className="truncate font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
              {typing ? "digitando…" : character?.status === "online" ? "linha ativa" : "sinal instável"}
            </span>
          </div>

          <button
            type="button"
            onClick={onOpenDossier}
            aria-label="Abrir dossiê de evidências"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[2px] text-muted-foreground transition-colors hover:bg-surface-raised hover:text-evidence focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          >
            <FolderOpen className="h-4 w-4" aria-hidden />
          </button>
        </div>

        {character?.suspect || suspicion > 0 ? (
          <div className="border-t border-border/60 px-4 py-1.5">
            <SuspicionMeter value={suspicion} />
          </div>
        ) : null}
      </div>

      <div ref={scrollRef} className="noir-scroll flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto px-3 py-3">
        <TimeSeparator dateLine={def.dateLine} clock={state.clock} weather={def.weather} />

        {entries.map((entry) => (
          <MessageBubble
            key={entry.id}
            entry={entry}
            character={entry.from === "player" ? undefined : cast[entry.from]}
            evidence={entry.evidenceId ? evidenceById.get(entry.evidenceId) : undefined}
            onInspect={onInspect}
          />
        ))}

        {typing ? <TypingIndicator name={character?.name.split(" ")[0] ?? "Contato"} /> : null}

        {!typing && !choices.length && node && !node.choices?.length ? (
          <div className="flex items-center justify-center gap-2 py-3 font-mono text-[9px] uppercase tracking-widest text-muted-foreground/70">
            <Lock className="h-3 w-3" aria-hidden />
            Linha encerrada — aguarde um novo contato
          </div>
        ) : null}
      </div>

      {choices.length ? (
        <ChoiceTray choices={choices} onChoose={(choiceId) => onChoose(thread, choiceId)} />
      ) : null}
    </div>
  );
};
