import { ScanLine } from "lucide-react";
import type { Evidence } from "@/game/types";

interface EvidenceCardProps {
  evidence: Evidence;
  onInspect: (evidence: Evidence) => void;
}

export const EvidenceCard = ({ evidence, onInspect }: EvidenceCardProps) => (
  <div className="mt-1 w-full max-w-[92%] animate-message-in self-center rounded-r-sm border-y border-r border-border border-l-2 border-l-evidence bg-card p-3 text-left">
    <div className="mb-2.5 flex items-center justify-between gap-2 border-b border-border pb-2">
      <span className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-evidence">
        <span className="h-2 w-2 bg-evidence" aria-hidden />
        {evidence.code}
      </span>
      <span className="rounded-[2px] border border-evidence/40 bg-evidence-surface px-1.5 py-0.5 font-mono text-[9px] text-evidence">
        {evidence.tag}
      </span>
    </div>

    <h4 className="mb-1 font-sans text-xs font-semibold text-foreground">
      {evidence.title}
    </h4>
    <p className="text-[11px] leading-relaxed text-muted-foreground">
      {evidence.summary}
    </p>

    <button
      type="button"
      onClick={() => onInspect(evidence)}
      className="mt-3 flex h-8 w-full items-center justify-center gap-1.5 rounded-[2px] border border-border bg-surface-raised font-mono text-[10px] uppercase tracking-wider text-muted-foreground transition-colors duration-fast hover:border-primary/50 hover:text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
    >
      <ScanLine className="h-3 w-3" aria-hidden />
      Examinar metadados
    </button>
  </div>
);
