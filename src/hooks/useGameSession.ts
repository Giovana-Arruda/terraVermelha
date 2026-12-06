import { useCallback, useEffect, useRef, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { Json } from "@/integrations/supabase/types";
import {
  accuse as accuseState,
  advanceIfChained,
  choose as chooseState,
  createInitialState,
  revealNextMessage,
} from "@/game/engine";
import type { CaseDefinition, GameState } from "@/game/types";

/**
 * "local"  — gravado apenas neste aparelho (jogador sem conta)
 * "saving" — enviando para a conta
 * "saved"  — gravado na conta
 */
export type SaveStatus = "idle" | "local" | "saving" | "saved" | "error";

const readLocal = (key: string, caseId: string): GameState | null => {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as GameState;
    return parsed?.caseId === caseId ? parsed : null;
  } catch {
    return null;
  }
};

const writeLocal = (key: string, state: GameState) => {
  try {
    window.localStorage.setItem(key, JSON.stringify(state));
  } catch {
    // Sem espaço no aparelho: o jogo segue em memória.
  }
};

/**
 * Sessão do caso. O jogo sempre roda: o progresso vive neste aparelho e, quando
 * existe conta, é sincronizado com ela. Ao entrar numa conta, vence o save mais
 * avançado — o local é enviado se estiver à frente, senão a conta prevalece.
 */
export const useGameSession = (def: CaseDefinition, userId: string | null) => {
  const storageKey = `linha-morta:save:${def.id}`;
  const [state, setState] = useState<GameState | null>(null);
  const [loading, setLoading] = useState(true);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("idle");
  const [syncFailed, setSyncFailed] = useState(false);
  const skipNextSave = useRef(true);
  const booted = useRef(false);

  useEffect(() => {
    let active = true;
    if (!booted.current) setLoading(true);

    const load = async () => {
      const local = readLocal(storageKey, def.id);
      let next: GameState;

      if (!userId) {
        next = local ?? createInitialState(def);
      } else {
        const { data, error } = await supabase
          .from("case_saves")
          .select("state")
          .eq("user_id", userId)
          .eq("case_id", def.id)
          .maybeSingle();

        if (!active) return;

        if (error) setSyncFailed(true);

        const remote = !error && data?.state ? (data.state as unknown as GameState) : null;
        const validRemote = remote?.caseId === def.id ? remote : null;

        if (validRemote && (!local || validRemote.sequence >= local.sequence)) {
          next = validRemote;
        } else if (local) {
          next = local;
          const { error: pushError } = await supabase.from("case_saves").upsert(
            {
              user_id: userId,
              case_id: def.id,
              state: local as unknown as Json,
              updated_at: new Date().toISOString(),
            },
            { onConflict: "user_id,case_id" },
          );
          if (pushError) setSyncFailed(true);
        } else {
          next = createInitialState(def);
        }
      }

      if (!active) return;
      setState(next);
      writeLocal(storageKey, next);
      skipNextSave.current = true;
      booted.current = true;
      setSaveStatus(userId ? "saved" : "local");
      setLoading(false);
    };

    void load();

    return () => {
      active = false;
    };
  }, [def, storageKey, userId]);

  useEffect(() => {
    if (!state || loading) return;

    if (skipNextSave.current) {
      skipNextSave.current = false;
      return;
    }

    writeLocal(storageKey, state);

    if (!userId) {
      setSaveStatus("local");
      return;
    }

    setSaveStatus("saving");
    const timer = window.setTimeout(() => {
      const persist = async () => {
        const { error } = await supabase.from("case_saves").upsert(
          {
            user_id: userId,
            case_id: def.id,
            state: state as unknown as Json,
            updated_at: new Date().toISOString(),
          },
          { onConflict: "user_id,case_id" },
        );
        setSaveStatus(error ? "error" : "saved");
      };
      void persist();
    }, 700);

    return () => window.clearTimeout(timer);
  }, [def, state, userId, loading, storageKey]);

  const revealNext = useCallback(
    (thread: string) => {
      setState((prev) =>
        prev ? advanceIfChained(revealNextMessage(prev, def, thread), def, thread) : prev,
      );
    },
    [def],
  );

  const chooseOption = useCallback(
    (thread: string, choiceId: string) => {
      setState((prev) => (prev ? chooseState(prev, def, thread, choiceId) : prev));
    },
    [def],
  );

  const accuse = useCallback(
    (suspectId: string, evidenceId: string | null) => {
      setState((prev) => (prev ? accuseState(prev, def, suspectId, evidenceId) : prev));
    },
    [def],
  );

  const restart = useCallback(async () => {
    if (userId) {
      await supabase
        .from("case_saves")
        .delete()
        .eq("user_id", userId)
        .eq("case_id", def.id);
    }

    const fresh = createInitialState(def);
    writeLocal(storageKey, fresh);
    skipNextSave.current = true;
    setState(fresh);
    setSaveStatus(userId ? "saved" : "local");
    setSyncFailed(false);
  }, [def, storageKey, userId]);

  return {
    state,
    loading,
    saveStatus,
    syncFailed,
    revealNext,
    chooseOption,
    accuse,
    restart,
  };
};
