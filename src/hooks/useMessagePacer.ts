import { useEffect, useState } from "react";
import { getCurrentNode } from "@/game/engine";
import type { CaseDefinition, GameState } from "@/game/types";

/**
 * Revela as mensagens do nó atual uma a uma, respeitando o tempo de "digitando"
 * de cada uma. Enquanto houver mensagem pendente, `typing` fica ativo e as
 * escolhas permanecem escondidas — a espera é parte do suspense.
 */
export const useMessagePacer = (
  def: CaseDefinition,
  state: GameState | null,
  thread: string | null,
  onReveal: (thread: string) => void,
) => {
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    if (!state || !thread) {
      setTyping(false);
      return;
    }

    const node = getCurrentNode(state, def, thread);
    if (!node) {
      setTyping(false);
      return;
    }

    const revealed = state.revealedByThread[thread] ?? 0;
    const next = node.messages[revealed];

    if (!next) {
      setTyping(false);
      return;
    }

    const fromCharacter = next.from !== "player" && next.from !== "sistema";
    const delay = next.typingMs ?? (next.system ? 500 : 1400);

    setTyping(fromCharacter);
    const timer = window.setTimeout(() => onReveal(thread), delay);

    return () => {
      window.clearTimeout(timer);
      setTyping(false);
    };
  }, [def, state, thread, onReveal]);

  return { typing };
};
