import { FolderSearch, ScanLine, X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { CaseDefinition, GameState } from "@/game/types";

interface EvidenceDrawerProps {
  def: CaseDefinition;
  state: GameState;
  open: boolean;
  highlightId?: string;
  onClose: () => void;
}

/** Dossiê do caso: fica dentro da moldura do aparelho, nunca em portal de tela cheia. */
export const EvidenceDrawer = ({
  def,
  state,
  open,
  highlightId,
  onClose,
}: EvidenceDrawerProps) => {
  if (!open) return null;

  const collected = def.evidence.filter((item) => state.evidence.includes(item.id));

  return (
    <div className="absolute inset-0 z-40 flex justify-end">
      <button
        type="button"
        onClick={onClose}
        aria-label="Fechar dossiê"
        className="absolute inset-0 bg-backdrop/80 backdrop-blur-[2px]"
      />

      <section className="noir-grain relative flex h-full w-[88%] animate-drawer-up flex-col border-l border-border bg-background">
        <header className="flex shrink-0 items-center justify-between gap-2 border-b border-border bg-card/60 px-4 py-3">
          <div className="flex flex-col">
            <span className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-evidence">
              <FolderSearch className="h-3.5 w-3.5" aria-hidden />
              Dossiê de evidências
            </span>
            <span className="font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
              {collected.length} de {def.evidence.length} arquivadas
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar dossiê"
            className="flex h-8 w-8 items-center justify-center rounded-[2px] text-muted-foreground transition-colors hover:bg-surface-raised hover:text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          >
            <X className="h-4 w-4" aria-hidden />
          </button>
        </header>

        <div className="noir-scroll flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto p-4">
          {collected.length ? (
            collected.map((item) => (
              <article
                key={item.id}
                className={cn(
                  "rounded-r-sm border-y border-r border-border border-l-2 border-l-evidence bg-card p-3",
                  highlightId === item.id && "glow-sodium",
                )}
              >
                <div className="mb-2 flex items-center justify-between gap-2 border-b border-border pb-2">
                  <span className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-evidence">
                    <span className="h-2 w-2 bg-evidence" aria-hidden />
                    {item.code}
                  </span>
                  <span className="rounded-[2px] border border-evidence/40 bg-evidence-surface px-1.5 py-0.5 font-mono text-[9px] text-evidence">
                    {item.tag}
                  </span>
                </div>

                <h4 className="mb-1 font-sans text-[13px] font-semibold text-foreground">
                  {item.title}
                </h4>
                <p className="text-[11px] leading-relaxed text-muted-foreground">
                  {item.summary}
                </p>

                {item.pointsTo ? (
                  <p className="mt-2 flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
                    <ScanLine className="h-3 w-3 text-evidence" aria-hidden />
                    Aponta para: {item.pointsTo}
                  </p>
                ) : null}
              </article>
            ))
          ) : (
            <div className="flex flex-1 flex-col items-center justify-center gap-2 px-6 text-center">
              <FolderSearch className="h-6 w-6 text-border-strong" aria-hidden />
              <p className="font-mono text-[10px] uppercase leading-relaxed tracking-wider text-muted-foreground">
                Nenhuma evidência arquivada. As provas aparecem aqui conforme os contatos
                entregam documentos.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
