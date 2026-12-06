import type { ReactNode } from "react";
import { rainBackdrop } from "@/game/assets";
import { CityMap } from "./CityMap";

interface PhoneFrameProps {
  children: ReactNode;
}

/**
 * No celular o jogo ocupa a tela inteira.
 * No desktop ele aparece dentro de uma moldura maior,
 * simulando um tablet, sobre um fundo de chuva escurecido.
 */


export const PhoneFrame = ({ children }: PhoneFrameProps) => (
  <div className="relative flex min-h-[100dvh] w-full items-center justify-center overflow-hidden bg-backdrop py-6">
    <img
      src={rainBackdrop}
      crossOrigin="anonymous"
      alt=""
      aria-hidden
      className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-60"
    />
<div className="noir-grain relative h-[100dvh] w-full overflow-hidden bg-background sm:h-[820px] sm:w-[620px] sm:rounded-[28px] sm:border sm:border-border-strong/50 sm:shadow-device">
  <CityMap />
</div>
    <div className="vignette pointer-events-none absolute inset-0" />
    <div className="scanlines pointer-events-none absolute inset-0 opacity-30" />

    <div className="relative z-10 flex w-full flex-col items-center">
      <div className="noir-grain relative h-[100dvh] w-full overflow-hidden bg-background sm:h-[820px] sm:w-[620px] sm:rounded-[28px] sm:border sm:border-border-strong/50 sm:shadow-device">
        {children}
      </div>

      <p className="mt-4 hidden font-mono text-[15px] uppercase tracking-[0.35em] text-muted-foreground/70 sm:block">
        Terra Vermelha • Jogo Interativo
      </p>
    </div>
  </div>
);