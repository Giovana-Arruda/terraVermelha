import { useState } from "react";
import {
  MapPin,
  Plus,
  Minus,
  LocateFixed,
  X,
} from "lucide-react";

interface MapLocation {
  id: string;
  name: string;
  description: string;
  top: string;
  left: string;
  image: string;
  color?: string;
}


const locations: MapLocation[] = [
  {
    id: "casa-vargas",
    name: "Casa Vargas",
    description: "Residência da família Vargas.",
    top: "27%",
    left: "24%",
    image: "/images/locations/casa-vargas.png",
    color: "#9b2c2c",
  },

{
    id: "hotel",
    name: "Hotel Aurora",
    description: "Hotel onde Gustavo estava hospedada.",
    top: "68%",
    left: "27%",
    image: "/src/assets/Hotel.png",
    color: "#9b2c2c",
  },
{
    id: "praca",
    name: "Praça Central",
    description: "Principal ponto de encontro da cidade.",
    top: "40%",
    left: "42%",
    image: "/src/assets/praca.png",
    color: "#9b2c2c",
  },
  {
    id: "aurora",
    name: "Aurora Bistrô",
    description: "Restaurante de Marina Vargas, próxima ao rio.",
    top: "80%",
    left: "30%",
    image: "/src/assets/restaurante.png",
    color: "#9b2c2c",
  },
  {
    id: "bar",
    name: "Bar da Dona Maria",
    description: "Bar tradicional da cidade.",
    top: "57%",
    left: "29%",
    image: "/src/assets/BarDonaMaria.png",
    color: "#9b2c2c",
  },
  {
    id: "dique",
    name: "Beira do Rio",
    description: "Local onde o carro de Marina foi encontrado.",
    top: "34%",
    left: "64%",
    image: "src/assets/beiraRio.png",
    color: "#8b1e1e",
  },
];

export const CityMap = () => {
  const [selectedLocation, setSelectedLocation] =
    useState<MapLocation | null>(null);

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#e9e6dc] text-[#34352f]">

      {/* =====================================================
          MAPA
      ====================================================== */}

      <div className="absolute inset-0">

        {/* Áreas verdes */}
        <div className="absolute left-0 top-0 h-[23%] w-[27%] bg-[#d9dfce]" />

        <div className="absolute right-0 top-[4%] h-[19%] w-[18%] bg-[#d6ddca]" />

        <div className="absolute left-0 bottom-0 h-[24%] w-[26%] bg-[#dce1d2]" />

        <div className="absolute right-0 bottom-0 h-[23%] w-[17%] bg-[#d9dfce]" />

        {/* =================================================
            RIO VERMELHO
        ================================================== */}

        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 1000 800"
          preserveAspectRatio="none"
        >
          {/* margem externa */}
          <path
            d="
              M 835 -40
              C 775 60, 790 135, 735 220
              C 680 300, 710 370, 665 445
              C 620 520, 625 615, 570 840
            "
            fill="none"
            stroke="#b3e2e3"
            strokeWidth="145"
          />

          {/* água */}
          <path
            d="
              M 835 -40
              C 775 60, 790 135, 735 220
              C 680 300, 710 370, 665 445
              C 620 520, 625 615, 570 840
            "
            fill="none"
            stroke="#b3e2e3"
            strokeWidth="125"
          />

          {/* pequenas linhas de margem */}
          <path
            d="
              M 500 100 V 500 C 400 500, 400 600, 300 700
              C 725 90
              C 650 315, 680 380, 630 460
            "
            fill="none"
            stroke="#a7cacb"
            strokeWidth="2"
            strokeDasharray="8 10"
            opacity="0.6"
          />

          <path
            d="
              M 890 100
              C 835 80, 850 150, 785 240
              C 730 320, 765 390, 700 480
            "
            fill="none"
            stroke="#a7cacb"
            strokeWidth="2"
            strokeDasharray="8 10"
            opacity="0.6"
          />
        </svg>

        {/* =================================================
            QUARTEIRÕES
        ================================================== */}

        <div className="absolute left-[4%] top-[8%] h-[9%] w-[2%] rounded-sm bg-[#dedbd1]" />

        <div className="absolute left-[22%] top-[8%] h-[9%] w-[19%] rounded-sm bg-[#e1ded5]" />

        <div className="absolute left-[36%] top-[8%] h-[9%] w-[16%] rounded-sm bg-[#dddacf]" />

        <div className="absolute left-[55%] top-[8%] h-[9%] w-[11%] rounded-sm bg-[#e2dfd6]" />

        <div className="absolute left-[4%] top-[26%] h-[9%] w-[13%] rounded-sm bg-[#e1ded5]" />

        <div className="absolute left-[20%] top-[26%] h-[9%] w-[12%] rounded-sm bg-[#dcd9cf]" />

        <div className="absolute left-[35%] top-[26%] h-[9%] w-[14%] rounded-sm bg-[#e0ddd4]" />

        <div className="absolute left-[52%] top-[26%] h-[9%] w-[11%] rounded-sm bg-[#dddacf]" />

        <div className="absolute left-[4%] top-[41%] h-[8%] w-[13%] rounded-sm bg-[#dddacf]" />

        <div className="absolute left-[20%] top-[41%] h-[8%] w-[12%] rounded-sm bg-[#e1ded5]" />

        <div className="absolute left-[35%] top-[41%] h-[8%] w-[13%] rounded-sm bg-[#dcd9cf]" />

        <div className="absolute left-[4%] top-[54%] h-[10%] w-[14%] rounded-sm bg-[#e0ddd4]" />

        <div className="absolute left-[21%] top-[54%] h-[10%] w-[12%] rounded-sm bg-[#dddacf]" />

        <div className="absolute left-[36%] top-[54%] h-[10%] w-[13%] rounded-sm bg-[#e1ded5]" />

        {/* =================================================
            RUAS
        ================================================== */}

        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 1000 800"
          preserveAspectRatio="none"
        >

          {/* =========================
              RUAS DO LADO OESTE
          ========================== */}


          <path
            d="M 0 285 H 500"
            fill="none"
            stroke="#ffffff"
            strokeWidth="11"
          />

          <path
            d="M 0 405 H 500"
            fill="none"
            stroke="#ffffff"
            strokeWidth="15"
          />

          <path
            d="M 0 525 H 500"
            fill="none"
            stroke="#ffffff"
            strokeWidth="10"
          />

          <path
            d="M 0 635 H 500"
            fill="none"
            stroke="#ffffff"
            strokeWidth="12"
          />

          {/* =========================
              RUAS VERTICAIS
          ========================== */}

          <path
            d="M 185 0 V 800"
            fill="none"
            stroke="#ffffff"
            strokeWidth="11"
          />

          <path
            d="M 335 0 V 800"
            fill="none"
            stroke="#ffffff"
            strokeWidth="9"
          />

          <path
            d="M 500 0 V 800"
            fill="none"
            stroke="#ffffff"
            strokeWidth="11"
          />

                   <path
            d="M 465 0 H 600"
            fill="none"
            stroke="#ffffff"
            strokeWidth="11"
          />

          <path
            d="M 600 V 390"
            fill="none"
            stroke="#ffffff"
            strokeWidth="10"
          />
          
        </svg>

        {/* =================================================
            NOMES DE RUAS
        ================================================== */}

        <span className="absolute left-[7%] top-[20%] rotate-[-2deg] text-[8px] font-medium uppercase tracking-wide text-[#85847c]">
          Rua das Acácias
        </span>

        <span className="absolute left-[27%] top-[34%] text-[8px] font-medium uppercase tracking-wide text-[#85847c]">
          Rua Aurora
        </span>

        <span className="absolute left-[4%] top-[39%] text-[8px] font-medium uppercase tracking-wide text-[#85847c]">
          Rua do Comércio
        </span>

        <span className="absolute left-[27%] top-[66%] rotate-[-2deg] text-[8px] font-medium uppercase tracking-wide text-[#85847c]">
          Avenida Central
        </span>

        <span className="absolute left-[61%] top-[53%] rotate-[48deg] text-[8px] font-medium uppercase tracking-wide text-[#85847c]">
          Estrada do Dique
        </span>

        {/* =================================================
            BAIRROS
        ================================================== */}

        <span className="absolute left-[6%] top-[4%] text-[9px] font-semibold uppercase tracking-[0.18em] text-[#99978d]">
          Alto da Serra
        </span>

        <span className="absolute left-[38%] top-[13%] text-[9px] font-semibold uppercase tracking-[0.18em] text-[#99978d]">
          Centro
        </span>

        <span className="absolute left-[6%] top-[70%] text-[9px] font-semibold uppercase tracking-[0.18em] text-[#99978d]">
          Vila Nova
        </span>

        <span className="absolute right-[7%] top-[28%] text-[9px] font-semibold uppercase tracking-[0.18em] text-[#8eaaa9]">
          Margem Leste
        </span>

        {/* =================================================
            NOME DO RIO
        ================================================== */}

        <span className="absolute right-[9%] top-[49%] rotate-[-53deg] text-[9px] font-medium uppercase tracking-[0.22em] text-[#6f9c9d]">
          Rio Vermelho
        </span>

        {/* =================================================
            MARCADORES
        ================================================== */}

        {locations.map((location) => (
          <button
            key={location.id}
            type="button"
            onClick={() => setSelectedLocation(location)}
            style={{
              top: location.top,
              left: location.left,
            }}
            className="group absolute z-20 -translate-x-1/2 -translate-y-full focus:outline-none"
            aria-label={location.name}
          >
            <div className="relative flex flex-col items-center">

              <div className="mb-1 max-w-[110px] whitespace-nowrap rounded bg-white/90 px-1.5 py-0.5 text-[8px] font-semibold text-[#45463f] shadow-sm opacity-0 transition-opacity group-hover:opacity-100">
                {location.name}
              </div>

              <div
                className="relative flex h-8 w-8 items-center justify-center rounded-full border-2 border-white shadow-lg transition-transform duration-150 group-hover:scale-110"
                style={{
                  backgroundColor: location.color || "#9b2c2c",
                }}
              >
                <MapPin
                  className="h-4 w-4 fill-white text-white"
                  strokeWidth={2}
                />

                <span className="absolute inset-[-5px] rounded-full border border-[#9b2c2c]/20" />
              </div>

            </div>
          </button>
        ))}
      </div>

      {/* =====================================================
          CABEÇALHO
      ====================================================== */}

      <div className="absolute left-4 top-4 z-40">
        <div className="rounded-lg border border-black/10 bg-white/95 px-3 py-2 shadow-md backdrop-blur">

          <p className="text-[8px] font-semibold uppercase tracking-[0.25em] text-[#85847c]">
            Investigação
          </p>

          <p className="mt-0.5 text-sm font-semibold tracking-tight text-[#363730]">
            Terra Vermelha
          </p>

        </div>
      </div>

      {/* =====================================================
          CONTROLES
      ====================================================== */}

      <div className="absolute right-4 top-4 z-40 flex flex-col overflow-hidden rounded-lg border border-black/10 bg-white shadow-md">

        <button
          type="button"
          className="flex h-9 w-9 items-center justify-center border-b border-black/10 text-[#55564f] transition hover:bg-[#f2f1ed]"
          aria-label="Aumentar zoom"
        >
          <Plus className="h-4 w-4" />
        </button>

        <button
          type="button"
          className="flex h-9 w-9 items-center justify-center text-[#55564f] transition hover:bg-[#f2f1ed]"
          aria-label="Diminuir zoom"
        >
          <Minus className="h-4 w-4" />
        </button>

      </div>

      <button
        type="button"
        className="absolute bottom-4 right-4 z-40 flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white text-[#55564f] shadow-md transition hover:bg-[#f2f1ed]"
        aria-label="Minha localização"
      >
        <LocateFixed className="h-4 w-4" />
      </button>

      {/* =====================================================
          PAINEL DO LOCAL
      ====================================================== */}

      {selectedLocation && (
        <div className="absolute inset-x-4 bottom-4 z-50 overflow-hidden rounded-2xl border border-black/10 bg-white shadow-2xl">

          <div className="relative flex gap-3 p-3">

            <img
              src={selectedLocation.image}
              alt={selectedLocation.name}
              className="h-24 w-36 shrink-0 rounded-lg object-cover"
            />

            <div className="min-w-0 flex-1 py-1">

              <p className="text-[8px] font-semibold uppercase tracking-[0.18em] text-[#8c8b83]">
                Localização
              </p>

              <h2 className="mt-1 text-sm font-semibold text-[#34352f]">
                {selectedLocation.name}
              </h2>

              <p className="mt-1 text-[11px] leading-relaxed text-[#77766e]">
                {selectedLocation.description}
              </p>

            </div>

            <button
              type="button"
              onClick={() => setSelectedLocation(null)}
              className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-black/5 text-[#66665f] transition hover:bg-black/10"
              aria-label="Fechar"
            >
              <X className="h-3.5 w-3.5" />
            </button>

          </div>
        </div>
      )}

      {/* =====================================================
          ESCALA
      ====================================================== */}

      <div className="absolute bottom-4 left-4 z-30 rounded bg-white/90 px-2 py-1 shadow-sm">

        <div className="h-1 w-12 border-x border-b border-[#55564f]" />

        <p className="mt-1 text-[7px] font-medium text-[#77766e]">
          500 m
        </p>

      </div>

    </div>
  );
};