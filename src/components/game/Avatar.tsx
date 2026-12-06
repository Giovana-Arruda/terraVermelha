import { cn } from "@/lib/utils";
import type { Character } from "@/game/types";

const accentRing: Record<Character["accent"], string> = {
  neutral: "border-border-strong/60",
  evidence: "border-evidence/60",
  terminal: "border-terminal/60",
  danger: "border-destructive/60",
};

const sizes = {
  sm: "h-9 w-9",
  md: "h-12 w-12",
  lg: "h-16 w-16",
} as const;

interface AvatarProps {
  character: Character;
  size?: keyof typeof sizes;
  className?: string;
  showStatus?: boolean;
}

/** Retrato tratado como ficha policial digitalizada: monocromático, alto contraste e varredura. */
export const Avatar = ({
  character,
  size = "md",
  className,
  showStatus = false,
}: AvatarProps) => (
  <span
    className={cn(
      "relative inline-flex shrink-0 overflow-hidden rounded-full border bg-background",
      accentRing[character.accent],
      sizes[size],
      className,
    )}
  >
    <img
      src={character.avatar}
      crossOrigin="anonymous"
      alt={`Retrato de ${character.name}`}
      loading="lazy"
      className="mugshot h-full w-full object-cover"
    />
    <span className="pointer-events-none absolute inset-0 opacity-30 [background-image:repeating-linear-gradient(0deg,transparent,transparent_2px,hsl(var(--backdrop)/0.95)_3px)]" />
    {showStatus ? (
      <span
        className={cn(
          "absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full ring-2 ring-background",
          character.status === "online"
            ? "bg-suspicion-low"
            : character.status === "offline"
              ? "bg-border-strong"
              : "bg-primary",
        )}
      />
    ) : null}
  </span>
);
