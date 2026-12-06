import type {
  CaseDefinition,
  Choice,
  Effect,
  GameState,
  Message,
  Requirements,
  StoryNode,
  TranscriptEntry,
} from "./types";

const MAX_SUSPICION = 100;

export const getNode = (
  def: CaseDefinition,
  nodeId: string,
): StoryNode | undefined => def.nodes.find((node) => node.id === nodeId);

export const getCurrentNode = (
  state: GameState,
  def: CaseDefinition,
  thread: string,
): StoryNode | undefined => {
  const nodeId = state.nodeByThread[thread];
  return nodeId ? getNode(def, nodeId) : undefined;
};

const formatClock = (totalMinutes: number): string => {
  const wrapped = ((totalMinutes % 1440) + 1440) % 1440;
  const hours = Math.floor(wrapped / 60);
  const minutes = wrapped % 60;
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
};

export const addMinutes = (clock: string, minutes: number): string => {
  const [hours, mins] = clock.split(":").map((part) => Number.parseInt(part, 10));
  const base = (Number.isFinite(hours) ? hours : 0) * 60 + (Number.isFinite(mins) ? mins : 0);
  return formatClock(base + minutes);
};

export const applyEffects = (
  state: GameState,
  def: CaseDefinition,
  effects: Effect[],
): GameState => {
  let next = state;

  for (const effect of effects) {
    switch (effect.type) {
      case "setFlag": {
        if (!next.flags.includes(effect.flag)) {
          next = { ...next, flags: [...next.flags, effect.flag] };
        }
        break;
      }
      case "addEvidence": {
        if (!next.evidence.includes(effect.evidenceId)) {
          next = { ...next, evidence: [...next.evidence, effect.evidenceId] };
        }
        break;
      }
      case "adjustSuspicion": {
        const current = next.suspicion[effect.characterId] ?? 0;
        const value = Math.max(0, Math.min(MAX_SUSPICION, current + effect.delta));
        next = {
          ...next,
          suspicion: { ...next.suspicion, [effect.characterId]: value },
        };
        break;
      }
      case "unlockThread": {
        if (!next.unlockedThreads.includes(effect.threadId)) {
          next = {
            ...next,
            unlockedThreads: [...next.unlockedThreads, effect.threadId],
          };
          const startId = def.starts[effect.threadId];
          if (startId) next = enterNode(next, def, effect.threadId, startId);
        }
        break;
      }
      case "goto": {
        const target = getNode(def, effect.nodeId);
        if (!target) break;
        next = enterNode(next, def, effect.threadId, effect.nodeId);
        break;
      }
      case "advanceClock": {
        next = { ...next, clock: addMinutes(next.clock, effect.minutes) };
        break;
      }
      case "openAccusation": {
        next = { ...next, status: "accusation" };
        break;
      }
      case "closeCase": {
        next = { ...next, status: "closed", endingId: effect.endingId };
        break;
      }
      default: {
        break;
      }
    }
  }

  return next;
};

export const enterNode = (
  state: GameState,
  def: CaseDefinition,
  thread: string,
  nodeId: string,
): GameState => {
  const node = getNode(def, nodeId);
  if (!node) return state;

  let next: GameState = {
    ...state,
    nodeByThread: { ...state.nodeByThread, [thread]: nodeId },
    revealedByThread: { ...state.revealedByThread, [thread]: 0 },
    transcripts: { ...state.transcripts, [thread]: state.transcripts[thread] ?? [] },
  };

  if (node.onEnter?.length) {
    next = applyEffects(next, def, node.onEnter);
  }

  return next;
};

export const createInitialState = (def: CaseDefinition): GameState => {
  const base: GameState = {
    caseId: def.id,
    status: "playing",
    clock: def.initialClock,
    flags: [],
    evidence: [],
    suspicion: {},
    unlockedThreads: [def.startThread],
    nodeByThread: {},
    transcripts: {},
    revealedByThread: {},
    takenChoices: [],
    sequence: 0,
  };

  let next = enterNode(base, def, def.startThread, def.startNode);

  for (const thread of def.threads) {
    const startId = def.starts[thread];
    if (startId && thread !== def.startThread) {
      next = enterNode(next, def, thread, startId);
    }
  }

  return next;
};

export const pendingMessages = (
  state: GameState,
  def: CaseDefinition,
  thread: string,
): Message[] => {
  const node = getCurrentNode(state, def, thread);
  if (!node) return [];
  const revealed = state.revealedByThread[thread] ?? 0;
  return node.messages.slice(revealed);
};

export const isThreadFullyRevealed = (
  state: GameState,
  def: CaseDefinition,
  thread: string,
): boolean => pendingMessages(state, def, thread).length === 0;

export const revealNextMessage = (
  state: GameState,
  def: CaseDefinition,
  thread: string,
): GameState => {
  const node = getCurrentNode(state, def, thread);
  if (!node) return state;

  const revealed = state.revealedByThread[thread] ?? 0;
  const message = node.messages[revealed];
  if (!message) return state;

  const sequence = state.sequence + 1;
  const entry: TranscriptEntry = {
    id: `${thread}-${node.id}-${revealed}`,
    from: message.from,
    text: message.text,
    at: sequence,
    clock: state.clock,
    attachment: message.attachment,
    evidenceId: message.evidenceId,
    system: message.system,
  };

  let next: GameState = {
    ...state,
    sequence,
    transcripts: {
      ...state.transcripts,
      [thread]: [...(state.transcripts[thread] ?? []), entry],
    },
    revealedByThread: { ...state.revealedByThread, [thread]: revealed + 1 },
  };

  if (message.evidenceId && !next.evidence.includes(message.evidenceId)) {
    next = { ...next, evidence: [...next.evidence, message.evidenceId] };
  }

  return next;
};

export const advanceIfChained = (
  state: GameState,
  def: CaseDefinition,
  thread: string,
): GameState => {
  const node = getCurrentNode(state, def, thread);
  if (!node?.next || node.next === node.id) return state;
  if (!isThreadFullyRevealed(state, def, thread)) return state;
  return enterNode(state, def, thread, node.next);
};

export const meetsRequirements = (
  state: GameState,
  requires?: Requirements,
): boolean => {
  if (!requires) return true;
  const flagsOk = (requires.flags ?? []).every((flag) => state.flags.includes(flag));
  const evidenceOk = (requires.evidence ?? []).every((id) =>
    state.evidence.includes(id),
  );
  return flagsOk && evidenceOk;
};

export const availableChoices = (
  state: GameState,
  def: CaseDefinition,
  thread: string,
): Choice[] => {
  const node = getCurrentNode(state, def, thread);
  if (!node?.choices?.length) return [];
  if (!isThreadFullyRevealed(state, def, thread)) return [];
  return node.choices.filter((choice) => meetsRequirements(state, choice.requires));
};

export const choose = (
  state: GameState,
  def: CaseDefinition,
  thread: string,
  choiceId: string,
): GameState => {
  const node = getCurrentNode(state, def, thread);
  const choice = node?.choices?.find((item) => item.id === choiceId);
  if (!node || !choice) return state;

  const sequence = state.sequence + 1;
  const entry: TranscriptEntry = {
    id: `${thread}-${node.id}-${choice.id}`,
    from: "player",
    text: choice.label,
    at: sequence,
    clock: state.clock,
    choiceTone: choice.tone,
  };

  let next: GameState = {
    ...state,
    sequence,
    takenChoices: [...state.takenChoices, `${node.id}:${choice.id}`],
    transcripts: {
      ...state.transcripts,
      [thread]: [...(state.transcripts[thread] ?? []), entry],
    },
  };

  if (choice.effects?.length) {
    next = applyEffects(next, def, choice.effects);
  }

  return enterNode(next, def, thread, choice.next);
};

export const accuse = (
  state: GameState,
  def: CaseDefinition,
  suspectId: string,
  evidenceId: string | null,
): GameState => {
  const solved =
    suspectId === def.truth.suspectId &&
    evidenceId === def.truth.requiredEvidenceId;

  return {
    ...state,
    status: "closed",
    accusation: { suspectId, evidenceId },
    endingId: solved ? def.truth.indictedEnding : def.truth.archivedEnding,
  };
};

/** Quantas mensagens do nó atual ainda não apareceram nesta conversa. */
export const pendingCount = (
  state: GameState,
  def: CaseDefinition,
  thread: string,
): number => {
  const node = getCurrentNode(state, def, thread);
  if (!node) return 0;
  const revealed = state.revealedByThread[thread] ?? 0;
  return Math.max(0, node.messages.length - revealed);
};

export const latestEntry = (
  state: GameState,
  thread: string,
): TranscriptEntry | undefined => {
  const entries = state.transcripts[thread];
  return entries?.length ? entries[entries.length - 1] : undefined;
};

export const suspicionOf = (state: GameState, characterId: string): number =>
  state.suspicion[characterId] ?? 0;

export const isUnlocked = (state: GameState, thread: string): boolean =>
  state.unlockedThreads.includes(thread);
