/**
 * Modelo de dados do jogo. Todo o roteiro é dado puro: trocar o script é editar
 * arquivos em src/game/story/, sem tocar em nenhum componente.
 */

/** Postura da resposta do detetive, exibida como etiqueta na opção. */
export type Tone = "Pressionar" | "Blefar" | "Empatia" | "Neutro" | "Dúvida";

export type AttachmentKind = "photo" | "document" | "audio";

export interface Attachment {
  kind: AttachmentKind;
  label: string;
  caption?: string;
}

export interface Message {
  id: string;
  /** "player" para o detetive, "sistema" para avisos do aparelho, ou o id de um personagem. */
  from: string;
  text: string;
  /** Tempo de "digitando" antes da mensagem aparecer, em milissegundos. */
  typingMs?: number;
  attachment?: Attachment;
  /** Coleta a evidência automaticamente quando a mensagem é revelada. */
  evidenceId?: string;
  system?: boolean;
}

export interface Requirements {
  flags?: string[];
  evidence?: string[];
}

export type Effect =
  | { type: "setFlag"; flag: string }
  | { type: "addEvidence"; evidenceId: string }
  | { type: "adjustSuspicion"; characterId: string; delta: number }
  | { type: "unlockThread"; threadId: string }
  /** Move uma conversa (mesmo já aberta) para outro nó — usado para reabrir um contato. */
  | { type: "goto"; threadId: string; nodeId: string }
  | { type: "advanceClock"; minutes: number }
  | { type: "openAccusation" }
  | { type: "closeCase"; endingId: string };

export interface Choice {
  id: string;
  /** O texto que o detetive envia. */
  label: string;
  tone?: Tone;
  /** A opção só aparece quando os requisitos são cumpridos. */
  requires?: Requirements;
  effects?: Effect[];
  next: string;
}

export interface StoryNode {
  id: string;
  thread: string;
  messages: Message[];
  choices?: Choice[];
  /** Encadeia automaticamente quando o nó não tem escolhas. */
  next?: string;
  onEnter?: Effect[];
}

export interface Character {
  id: string;
  name: string;
  /** Papel entre colchetes, exibido ao lado do nome. */
  role: string;
  avatar: string;
  accent: "neutral" | "evidence" | "terminal" | "danger";
  status: "online" | "offline" | "unknown";
  /** Prévia mostrada antes da primeira mensagem. */
  intro: string;
  suspect?: boolean;
}

export interface Evidence {
  id: string;
  code: string;
  title: string;
  summary: string;
  tag: string;
  /** Sugere o suspeito a que esta prova se conecta. */
  pointsTo?: string;
}

export interface Ending {
  id: string;
  verdict: "indicted" | "archived";
  stamp: string;
  title: string;
  report: string;
  lines: { label: string; value: string }[];
}

export interface CaseDefinition {
  id: string;
  title: string;
  tagline: string;
  briefing: string;
  /** Hora da ficção no início do caso, no formato HH:MM. */
  initialClock: string;
  dateLine: string;
  weather: string;
  startThread: string;
  startNode: string;
  /** Conversas já disponíveis ao abrir o telefone. */
  threads: string[];
  /** Nó de entrada de cada conversa (usado ao desbloquear ou reabrir um contato). */
  starts: Record<string, string>;
  nodes: StoryNode[];
  evidence: Evidence[];
  suspects: string[];
  truth: {
    suspectId: string;
    requiredEvidenceId: string;
    indictedEnding: string;
    archivedEnding: string;
  };
  endings: Record<string, Ending>;
}

export interface TranscriptEntry {
  id: string;
  from: string;
  text: string;
  /** Ordem global de revelação. */
  at: number;
  clock: string;
  attachment?: Attachment;
  evidenceId?: string;
  system?: boolean;
  choiceTone?: Tone;
}

export type GameStatus = "playing" | "accusation" | "closed";

export interface GameState {
  caseId: string;
  status: GameStatus;
  clock: string;
  flags: string[];
  evidence: string[];
  suspicion: Record<string, number>;
  unlockedThreads: string[];
  /** Nó atual de cada conversa; null quando a conversa acabou. */
  nodeByThread: Record<string, string | null>;
  /** Mensagens já reveladas, por conversa. */
  transcripts: Record<string, TranscriptEntry[]>;
  /** Quantas mensagens do nó atual já apareceram. */
  revealedByThread: Record<string, number>;
  takenChoices: string[];
  sequence: number;
  accusation?: { suspectId: string; evidenceId: string | null };
  endingId?: string;
}
