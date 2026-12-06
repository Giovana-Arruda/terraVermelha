import { FileText, Image, Mic } from "lucide-react";

const sections = [
  {
    title: "Fotos",
    icon: Image,
    items: [
      "Casa dos Vargas",
      "Beira do Rio",
      "Bar da Dona Maria",
      "Bistrô Aurora",
      "Hotel Aurora"
    ],
  },
  {
    title: "Documentos",
    icon: FileText,
    items: [
      "Dívida de Raul",
    ],
  },
  {
    title: "Áudios",
    icon: Mic,
    items: [],
  },
];

export const MediaApp = () => {
  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="shrink-0 border-b border-border px-4 py-4">
        <p className="font-mono text-[9px] uppercase tracking-[0.25em] text-muted-foreground">
          Investigação
        </p>

        <h1 className="mt-1 text-lg font-semibold">
          Mídias
        </h1>
      </div>

      <div className="noir-scroll flex-1 overflow-y-auto px-4 py-2">
        {sections.map((section) => {
          const Icon = section.icon;

          return (
            <section key={section.title} className="py-4">
              <div className="mb-3 flex items-center gap-2">
                <Icon className="h-3.5 w-3.5 text-primary" />

                <h2 className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  {section.title}
                </h2>
              </div>

              {section.items.length > 0 ? (
                <div className="space-y-2">
                  {section.items.map((item) => (
                    <button
                      key={item}
                      type="button"
                      className="flex w-full items-center gap-3 rounded border border-border bg-card/60 px-3 py-3 text-left transition-colors hover:border-primary/40 hover:bg-primary/5"
                    >
                      <Icon className="h-4 w-4 text-muted-foreground" />

                      <span className="text-xs">
                        {item}
                      </span>
                    </button>
                  ))}
                </div>
              ) : (
                <p className="font-mono text-[9px] uppercase tracking-wider text-muted-foreground/60">
                  Nenhum arquivo disponível
                </p>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
};