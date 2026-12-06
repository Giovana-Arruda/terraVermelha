import type { CaseDefinition } from "../types";

import { desconhecido } from "./desconhecido";
import { gabriela } from "./gabriela";
import { raul } from "./raul";
import { gustavo } from "./gustavo";
import { donaMaria } from "./donaMaria";

export const terraVermelha: CaseDefinition = {
  id: "terra-vermelha",

  title: "Terra Vermelha",

  tagline:
    "Uma cidade pequena no interior do Estado, que entre belas paisagens e grandes correntezas, esconde muitos segredos de seus moradores.",

  briefing:
    "Marina Vargas desapareceu há um ano, na madrugada de sexta-feira. O carro dela foi encontrado na rampa do dique, vazio, com o porta-malas aberto.\n\nA irmã dela, Gabriela Vargas, decidiu contratar você como última tentativa de descobrir o que aconteceu. Junte evidências para descobrir as últimas horas de Marina e encontrá-la o mais depressa possível.",

  initialClock: "10:41",

  dateLine: "SEXTA-FEIRA • 14 OUT",

  weather: "CHUVA 17°C",

  startThread: "desconhecido",

  startNode: "d1_abertura",

  threads: [
    "desconhecido",
    "gabriela",
    "raul",
    "gustavo",
    "dona_maria",
    "aurora",
    "dique",
  ],

  starts: {
    desconhecido: "d1_abertura",
  },

  suspects: [
    "raul",
    "gustavo",
  ],

  truth: {
    suspectId: "raul",
    requiredEvidenceId: "divida_marina",
    indictedEnding: "indiciado",
    archivedEnding: "arquivado",
  },

  nodes: [
    ...desconhecido,
    ...gabriela,
    ...raul,
     ...gustavo,
     ...donaMaria,
  ],

  evidence: [
    {
      id: "divida_marina",
      code: "EV-001",
      title: "Dívida de Raul",
      summary: "Registros indicam que Raul devia uma quantia significativa a Marina.",
      tag: "FINANCEIRO",
      pointsTo: "raul",
    },
  ],

  endings: {
    indiciado: {
      id: "indiciado",
      verdict: "indicted",
      stamp: "CASO CONCLUÍDO",
      title: "Indiciado",
      report: "As evidências reunidas apontam para Raul como principal responsável pelo desaparecimento de Marina.",
      lines: [
        {
          label: "Suspeito",
          value: "Raul Vargas",
        },
        {
          label: "Evidência principal",
          value: "Dívida de Raul",
        },
      ],
    },

    arquivado: {
      id: "arquivado",
      verdict: "archived",
      stamp: "CASO ARQUIVADO",
      title: "Arquivado",
      report: "As evidências reunidas não foram suficientes para sustentar uma acusação.",
      lines: [
        {
          label: "Status",
          value: "Evidências insuficientes",
        },
      ],
    },
  },
};