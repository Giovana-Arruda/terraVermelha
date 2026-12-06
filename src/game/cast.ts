import { avatars } from "./assets";

import type { Character } from "./types";

export const cast: Record<string, Character> = {
  desconhecido: {
    id: "desconhecido",
    name: "Número Privado",
    role: "",
    avatar: avatars.desconhecido,
    accent: "terminal",
    status: "unknown",
    intro: "Chamadas bloqueadas. Nenhum registro na operadora.",
  },

  gabriela: {
    id: "gabriela",
    name: "Gabriela Vargas",
    role: "[IRMÃ]",
    avatar: avatars.gabriela,
    accent: "neutral",
    status: "online",
    intro: "Irmã de Marina Vargas. Foi quem procurou você.",
  },

  raul: {
    id: "raul",
    name: "Raul Vargas",
    role: "[IRMÃO]",
    avatar: avatars.raul,
    accent: "neutral",
    status: "online",
    intro: "Irmão de Marina Vargas. Advogado.",
    suspect: true,
  },

  gustavo: {
    id: "gustavo",
    name: "Gustavo",
    role: "[CONHECIDO]",
    avatar: avatars.gustavo,
    accent: "danger",
    status: "online",
    intro: "Homem que Marina conhecia em segredo.",
    suspect: true,
  },

  dona_maria: {
    id: "dona_maria",
    name: "Dona Maria",
    role: "[PROPRIETÁRIA]",
    avatar: avatars.dona_maria,
    accent: "neutral",
    status: "online",
    intro: "Dona do bar onde Gustavo esteve na noite do desaparecimento.",
  },

  marina: {
    id: "marina",
    name: "Marina Vargas",
    role: "[DESAPARECIDA]",
    avatar: avatars.marina,
    accent: "evidence",
    status: "offline",
    intro: "Desaparecida durante a madrugada de sexta-feira.",
  },
};

export const getCharacter = (
  id: string
): Character | undefined => cast[id];