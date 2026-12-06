import { Check, FileText, Image as ImageIcon, Mic, Paperclip } from "lucide-react";
import { cn } from "@/lib/utils";
import type { AttachmentKind, Character, Evidence, TranscriptEntry } from "@/game/types";
import { EvidenceCard } from "./EvidenceCard";

const attachmentIcon: Record<AttachmentKind, typeof FileText> = {
  document: FileText,
  photo: ImageIcon,
  audio: Mic,
};

interface MessageBubbleProps {
  entry: TranscriptEntry;
  character?: Character;
  evidence?: Evidence;
  onInspect: (evidence: Evidence) => void;
}

export const MessageBubble = ({
  entry,
  character,
  evidence,
  onInspect,
}: MessageBubbleProps) => {
  if (entry.system) {
    return (
      <div className="flex justify-center px-2">
        <span className="rounded-[2px] border border-border bg-card/60 px-2.5 py-1 text-center font-mono text-[9px] uppercase tracking-widest text-muted-foreground">
          {entry.text}
        </span>
      </div>
    );
  }

  const isPlayer = entry.from === "player";
  const AttachmentIcon = entry.attachment
    ? attachmentIcon[entry.attachment.kind]
    : Paperclip;

  return (
    <div
      className={cn(
        "flex max-w-[88%] animate-message-in flex-col gap-1",
        isPlayer ? "items-end self-end" : "items-start self-start",
      )}
    >
      <span className="flex items-center gap-1.5 px-1 font-mono text-[9px] uppercase tracking-widest text-muted-foreground">
        <span>{isPlayer ? "Você" : character?.name ?? entry.from}</span>
        <span className="text-border-strong">•</span>
        <span>{entry.clock}</span>
      </span>

      <div
        className={cn(
          "rounded-2xl border px-3.5 py-2.5 text-[14px] leading-relaxed",
          isPlayer
            ? "rounded-tr-none border-border-strong/50 bg-surface-raised text-foreground"
            : "rounded-tl-none border-border bg-card text-card-foreground",
        )}
      >
        {entry.text}
      </div>

      {entry.attachment ? (
        <span className="flex items-center gap-1.5 rounded-[2px] border border-border bg-background px-2 py-1 font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
          <AttachmentIcon className="h-2.5 w-2.5" aria-hidden />
          {entry.attachment.label}
        </span>
      ) : null}

      {evidence ? <EvidenceCard evidence={evidence} onInspect={onInspect} /> : null}

      {isPlayer ? (
        <span className="flex items-center gap-1 px-1 font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
          Entregue // PGP_ACK
          <Check className="h-3 w-3 text-terminal" aria-hidden />
        </span>
      ) : null}
    </div>
  );
};
