import { ShieldCheck } from "lucide-react";
import { ThemeToggle } from "@/components/device/ThemeToggle";

interface StatusBarProps {
  clock: string;
}

export const StatusBar = ({ clock }: StatusBarProps) => (
  <header className="relative z-30 flex h-11 w-full shrink-0 select-none items-center justify-between border-b border-border/70 bg-background/95 px-4 backdrop-blur">
    <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold tracking-widest text-muted-foreground">
      <span className="inline-block h-1.5 w-1.5 animate-flicker rounded-full bg-primary" />
      <span>{clock}</span>
    </div>

    <div className="flex items-center gap-2">
      <div className="flex items-center gap-1 rounded-[2px] border border-terminal/30 bg-terminal-surface/70 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-terminal">
        <ShieldCheck className="h-2.5 w-2.5" aria-hidden />
        <span>PGP 4096</span>
      </div>

      <ThemeToggle />
    </div>

    <div className="flex items-center gap-2 font-mono text-[10px] text-muted-foreground">
      <span className="flex h-2.5 items-end gap-0.5" aria-hidden>
        <span className="h-1 w-0.5 bg-muted-foreground" />
        <span className="h-1.5 w-0.5 bg-muted-foreground" />
        <span className="h-2 w-0.5 bg-border-strong" />
        <span className="h-2.5 w-0.5 bg-border" />
      </span>

      <span className="font-bold tracking-tight text-destructive">
        14%
      </span>
    </div>
  </header>
);