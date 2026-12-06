import { MessageCircle, Map, Users, Image } from "lucide-react";

export type PhoneApp = "chats" | "map" | "contacts" | "media";

interface PhoneNavigationProps {
  activeApp: PhoneApp;
  onChange: (app: PhoneApp) => void;
}

const items = [
  {
    id: "chats" as const,
    label: "Conversas",
    icon: MessageCircle,
  },
  {
    id: "map" as const,
    label: "Mapa",
    icon: Map,
  },
  {
    id: "contacts" as const,
    label: "Contatos",
    icon: Users,
  },
  {
    id: "media" as const,
    label: "Mídias",
    icon: Image,
  },
];

export const PhoneNavigation = ({
  activeApp,
  onChange,
}: PhoneNavigationProps) => {
  return (
    <nav className="relative z-40 flex h-16 w-full shrink-0 border-t border-border bg-background/95 backdrop-blur-xl">
      {items.map(({ id, label, icon: Icon }) => {
        const active = activeApp === id;

        return (
          <button
            key={id}
            type="button"
            onClick={() => onChange(id)}
            className={`
              relative flex flex-1 flex-col items-center justify-center gap-1
              transition-colors duration-200
              ${
                active
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }
            `}
          >
            {active && (
              <span className="absolute top-0 h-[2px] w-8 rounded-full bg-primary shadow-[0_0_8px_hsl(var(--primary)/0.5)]" />
            )}

            <Icon
              className={`h-[18px] w-[18px] transition-transform duration-200 ${
                active ? "scale-110" : ""
              }`}
              strokeWidth={active ? 2 : 1.6}
            />

            <span className="font-mono text-[9px] uppercase tracking-wider">
              {label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};