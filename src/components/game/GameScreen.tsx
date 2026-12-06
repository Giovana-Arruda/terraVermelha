import { useEffect, useRef, useState } from "react";
import {
  CloudUpload,
  Gavel,
  HardDrive,
  LogOut,
  ShieldAlert,
  Volume2,
  VolumeX,
} from "lucide-react";
import { StatusBar } from "@/components/device/StatusBar";
import { cn } from "@/lib/utils";
import { defaultCase } from "@/game/story";
import type { Evidence } from "@/game/types";
import { useAuth } from "@/hooks/useAuth";
import { useGameSession, type SaveStatus } from "@/hooks/useGameSession";
import { useSfx } from "@/hooks/useSfx";
import { AccountPanel } from "./AccountPanel";
import { AccusationScreen } from "./AccusationScreen";
import { CaseClosure } from "./CaseClosure";
import { ChatThread } from "./ChatThread";
import { ContactList } from "./ContactList";
import { EvidenceDrawer } from "./EvidenceDrawer";


const saveLabel: Record<SaveStatus, string> = {
  idle: "pronto",
  local: "neste aparelho",
  saving: "gravando…",
  saved: "na conta",
  error: "falha ao salvar",
};

export const GameScreen = () => {
  const def = defaultCase;
  const { user, ready, displayName, signIn, signUp, signOut } = useAuth();
  const session = useGameSession(def, user?.id ?? null);
  const { muted, toggleMuted, play } = useSfx();

  const [activeThread, setActiveThread] = useState<string | null>(null);
  const [dossierOpen, setDossierOpen] = useState(false);
  const [highlightId, setHighlightId] = useState<string | undefined>(undefined);
  const [accusing, setAccusing] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  const state = session.state;
  const status = state?.status;
  const previousStatus = useRef(status);

  useEffect(() => {
    if (status === "accusation" && previousStatus.current !== "accusation") {
      play("alerta");
    }
    previousStatus.current = status;
  }, [status, play]);

  useEffect(() => {
    if (status === "closed") setAccusing(false);
  }, [status]);

  const inspect = (evidence: Evidence) => {
    setHighlightId(evidence.id);
    setDossierOpen(true);
  };

  const restart = async () => {
    await session.restart();
    setActiveThread(null);
    setAccusing(false);
    setDossierOpen(false);
  };

  if (!ready) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary/80">
          Terra Vermelha
        </span>
        <span className="font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
          inicializando aparelho…
        </span>
      </div>
    );
  }

  const content = (() => {
    if (accountOpen) {
      return (
        <AccountPanel
          onSignIn={signIn}
          onSignUp={signUp}
          onBack={() => setAccountOpen(false)}
        />
      );
    }

    if (session.loading || !state) {
      return (
        <div className="flex flex-1 flex-col items-center justify-center gap-3 px-8 text-center">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary/80">
            Abrindo canal seguro
          </span>
          <span className="font-mono text-[9px] uppercase leading-relaxed tracking-wider text-muted-foreground">
            Lendo o inquérito gravado…
          </span>
        </div>
      );
    }

    if (status === "closed") {
      return <CaseClosure def={def} state={state} onRestart={() => void restart()} />;
    }

    if (accusing) {
      return (
        <AccusationScreen
          def={def}
          state={state}
          onCancel={() => setAccusing(false)}
          onConfirm={(suspectId, evidenceId) => {
            session.accuse(suspectId, evidenceId);
            setAccusing(false);
            play("acusacao");
          }}
        />
      );
    }

    if (activeThread) {
      return (
        <ChatThread
          def={def}
          state={state}
          thread={activeThread}
          onBack={() => setActiveThread(null)}
          onReveal={session.revealNext}
          onChoose={session.chooseOption}
          onInspect={inspect}
          onOpenDossier={() => {
            setHighlightId(undefined);
            setDossierOpen(true);
          }}
          play={play}
        />
      );
    }

    return (
      <ContactList
        def={def}
        state={state}
        displayName={displayName}
        onOpenThread={(thread) => setActiveThread(thread)}
        onOpenDossier={() => {
          setHighlightId(undefined);
          setDossierOpen(true);
        }}
        onRestart={() => void restart()}
      />
    );
  })();

  return (
    <div className="flex h-full min-h-0 flex-col">
      <StatusBar clock={state?.clock ?? def.initialClock} />

      <div className="flex shrink-0 items-center justify-between gap-2 border-b border-border bg-card/40 px-4 py-1.5">
        <span className="flex min-w-0 items-center gap-2 font-mono text-[9px] uppercase tracking-widest text-muted-foreground">
          <span className="truncate text-primary/90">{def.title}</span>
          <span className="text-border-strong">•</span>
          <span className="flex items-center gap-1 truncate">
            {user ? (
              <CloudUpload className="h-3 w-3 shrink-0 text-terminal" aria-hidden />
            ) : (
              <HardDrive className="h-3 w-3 shrink-0" aria-hidden />
            )}
            {session.loading ? "abrindo" : saveLabel[session.saveStatus]}
          </span>
        </span>

        <span className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={toggleMuted}
            aria-label={muted ? "Ativar som" : "Silenciar som"}
            className="flex h-7 w-7 items-center justify-center rounded-[2px] text-muted-foreground transition-colors hover:bg-surface-raised hover:text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          >
            {muted ? (
              <VolumeX className="h-3.5 w-3.5" aria-hidden />
            ) : (
              <Volume2 className="h-3.5 w-3.5" aria-hidden />
            )}
          </button>

          {user ? (
            <button
              type="button"
              onClick={() => void signOut()}
              aria-label="Sair da conta"
              className="flex h-7 w-7 items-center justify-center rounded-[2px] text-muted-foreground transition-colors hover:bg-surface-raised hover:text-destructive focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setAccountOpen(true)}
              className="flex h-7 items-center gap-1.5 rounded-[2px] border border-terminal/40 px-2 font-mono text-[9px] uppercase tracking-wider text-terminal transition-colors hover:bg-terminal-surface focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              <CloudUpload className="h-3 w-3" aria-hidden />
              Salvar na conta
            </button>
          )}
        </span>
      </div>

      {session.syncFailed ? (
        <p className="flex shrink-0 items-start gap-2 border-b border-destructive/40 bg-destructive-surface/60 px-4 py-2 font-mono text-[9px] uppercase leading-relaxed tracking-wider text-destructive">
          <ShieldAlert className="mt-0.5 h-3 w-3 shrink-0" aria-hidden />
          Sem sincronizar com a conta. O progresso continua gravado neste aparelho.
        </p>
      ) : null}

      {content}

      {status === "accusation" && !accusing && !accountOpen ? (
        <div className="shrink-0 border-t border-border bg-destructive-surface/60 p-3">
          <button
            type="button"
            onClick={() => {
              setAccusing(true);
              play("alerta");
            }}
            className={cn(
              "flex h-12 w-full items-center justify-center gap-2 rounded-[2px] border border-destructive/70 bg-destructive-surface/80 font-mono text-xs font-bold uppercase tracking-widest text-destructive transition-all duration-150",
              "hover:bg-destructive hover:text-destructive-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-destructive",
            )}
          >
            <Gavel className="h-4 w-4" aria-hidden />
            Encerrar investigação e acusar
          </button>
          <p className="mt-1.5 flex items-center justify-center gap-1.5 font-mono text-[9px] uppercase tracking-wider text-destructive/90">
            <ShieldAlert className="h-3 w-3" aria-hidden />
            Decisão definitiva — revise o dossiê antes de assinar
          </p>
        </div>
      ) : null}

      {state ? (
        <EvidenceDrawer
          def={def}
          state={state}
          open={dossierOpen}
          highlightId={highlightId}
          onClose={() => {
            setDossierOpen(false);
            setHighlightId(undefined);
          }}
        />
      ) : null}
    </div>
  );
};
