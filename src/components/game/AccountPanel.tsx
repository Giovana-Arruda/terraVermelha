import { useState, type FormEvent } from "react";
import {
  ChevronLeft,
  CloudUpload,
  Fingerprint,
  HardDrive,
  Loader2,
  ShieldAlert,
  UserPlus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface AccountPanelProps {
  onSignIn: (email: string, password: string) => Promise<void>;
  onSignUp: (email: string, password: string, name: string) => Promise<void>;
  onBack: () => void;
}

type Mode = "entrar" | "criar";

/**
 * Painel opcional de conta. O jogo não exige login: a conta serve para o caso
 * acompanhar o jogador em outros aparelhos.
 */
export const AccountPanel = ({ onSignIn, onSignUp, onBack }: AccountPanelProps) => {
  const [mode, setMode] = useState<Mode>("criar");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);
    setBusy(true);
    try {
      if (mode === "criar") {
        await onSignUp(email.trim(), password, name.trim() || email.split("@")[0]);
      } else {
        await onSignIn(email.trim(), password);
      }
      onBack();
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "Não foi possível abrir a linha. Tente novamente.",
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex shrink-0 items-center gap-3 border-b border-border bg-card/70 px-3 py-2.5">
        <button
          type="button"
          onClick={onBack}
          aria-label="Voltar para o caso"
          className="-ml-1 flex h-8 w-8 items-center justify-center rounded-[2px] text-muted-foreground transition-colors hover:bg-surface-raised hover:text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden />
        </button>
        <span className="font-mono text-[10px] uppercase tracking-widest text-terminal">
          Canal seguro
        </span>
      </div>

      <div className="noir-scroll flex min-h-0 flex-1 flex-col overflow-y-auto">
        <div className="border-b border-border p-4">
          <h2 className="font-display text-xl font-extrabold tracking-tight text-foreground">
            Levar o caso com você
          </h2>
          <p className="mt-1 text-[12px] leading-relaxed text-muted-foreground">
            Você pode jogar inteiro sem conta — o progresso fica gravado neste aparelho. Com
            uma conta, ele continua de onde parou em qualquer outro.
          </p>

          <div className="mt-3 flex flex-col gap-1.5 font-mono text-[9px] uppercase tracking-wider">
            <span className="flex items-center gap-1.5 text-muted-foreground">
              <HardDrive className="h-3 w-3" aria-hidden />
              Neste aparelho — sempre ativo
            </span>
            <span className="flex items-center gap-1.5 text-terminal">
              <CloudUpload className="h-3 w-3" aria-hidden />
              Na conta — opcional, com o save mais avançado
            </span>
          </div>
        </div>

        <form onSubmit={submit} className="flex flex-col gap-3 p-4">
          <div className="grid grid-cols-2 gap-2">
            {(["criar", "entrar"] as Mode[]).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => {
                  setMode(option);
                  setError(null);
                }}
                className={cn(
                  "flex h-9 items-center justify-center gap-1.5 rounded-[2px] border font-mono text-[10px] uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                  mode === option
                    ? "border-primary/60 bg-primary/10 text-primary"
                    : "border-border text-muted-foreground hover:border-border-strong",
                )}
              >
                {option === "criar" ? (
                  <UserPlus className="h-3.5 w-3.5" aria-hidden />
                ) : (
                  <Fingerprint className="h-3.5 w-3.5" aria-hidden />
                )}
                {option === "criar" ? "Criar conta" : "Já tenho conta"}
              </button>
            ))}
          </div>

          {mode === "criar" ? (
            <div className="flex flex-col gap-1.5">
              <Label
                htmlFor="nome"
                className="font-mono text-[9px] uppercase tracking-widest text-muted-foreground"
              >
                Nome do detetive
              </Label>
              <Input
                id="nome"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Como o caso vai te chamar"
                autoComplete="name"
                className="h-11 rounded-[2px] border-border bg-card font-mono text-[13px] text-foreground placeholder:text-muted-foreground/70"
              />
            </div>
          ) : null}

          <div className="flex flex-col gap-1.5">
            <Label
              htmlFor="email"
              className="font-mono text-[9px] uppercase tracking-widest text-muted-foreground"
            >
              E-mail
            </Label>
            <Input
              id="email"
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="detetive@linhamorta.com"
              autoComplete="email"
              className="h-11 rounded-[2px] border-border bg-card font-mono text-[13px] text-foreground placeholder:text-muted-foreground/70"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <Label
              htmlFor="senha"
              className="font-mono text-[9px] uppercase tracking-widest text-muted-foreground"
            >
              Senha
            </Label>
            <Input
              id="senha"
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Mínimo de 6 caracteres"
              autoComplete={mode === "criar" ? "new-password" : "current-password"}
              className="h-11 rounded-[2px] border-border bg-card font-mono text-[13px] text-foreground placeholder:text-muted-foreground/70"
            />
          </div>

          {error ? (
            <p className="flex items-start gap-2 rounded-[2px] border border-destructive/40 bg-destructive-surface/60 p-2.5 font-mono text-[10px] leading-relaxed tracking-wide text-destructive">
              <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
              {error}
            </p>
          ) : null}

          <Button
            type="submit"
            disabled={busy}
            className="mt-1 h-12 gap-2 rounded-[2px] font-mono text-[11px] uppercase tracking-widest"
          >
            {busy ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
            ) : (
              <CloudUpload className="h-4 w-4" aria-hidden />
            )}
            {mode === "criar" ? "Criar conta e sincronizar" : "Entrar e sincronizar"}
          </Button>

          <p className="text-center font-mono text-[9px] uppercase leading-relaxed tracking-wider text-muted-foreground/70">
            O save mais avançado é o que permanece
          </p>
        </form>
      </div>
    </div>
  );
};
