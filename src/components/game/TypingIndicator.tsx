interface TypingIndicatorProps {
  name: string;
}

export const TypingIndicator = ({ name }: TypingIndicatorProps) => (
  <div className="flex animate-message-in items-center gap-2 self-start pl-1">
    <div className="flex items-center gap-1.5 rounded-2xl rounded-tl-none border border-border bg-card px-3 py-2 shadow-sm">
      <span className="mr-1 font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
        {name} digitando
      </span>
      <span className="h-1.5 w-1.5 animate-typing-dot rounded-full bg-primary" />
      <span className="h-1.5 w-1.5 animate-typing-dot rounded-full bg-primary [animation-delay:0.2s]" />
      <span className="h-1.5 w-1.5 animate-typing-dot rounded-full bg-primary [animation-delay:0.4s]" />
    </div>
  </div>
);
