import type { StoryNode } from "../types";

export const desconhecido: StoryNode[] = [
  {
    id: "d1",
    thread: "desconhecido",

    messages: [
      {
        id: "d1m1",
        from: "desconhecido",
        text: "Você realmente pretende descobrir o que aconteceu com Marina?",
        typingMs: 2800,
      },
    ],

    choices: [
      {
        id: "d1_quem",
        label: "Quem está falando?",
        tone: "neutro",
        next: "d2_identidade",
      },
    ],
  },

  {
    id: "d2_identidade",
    thread: "desconhecido",

    messages: [
      {
        id: "d2m1",
        from: "desconhecido",
        text: "Alguém que está mais interessado em saber a verdade do que provavelmente sua própria família.",
        typingMs: 2800,
      },
    ],

    choices: [
      {
        id: "d1_fatos",
        label: "Seu interesse nesse caso parece suspeito.",
        tone: "pressionar",
        next: "d2_fatos",
      },
      {
        id: "d2_duvida",
        label: "Não tenho certeza de que sou a pessoa certa para esse caso.",
        tone: "Dúvida",
        next: "d3_identidade",
      },
    ],
  },

  {
    id: "d3_identidade",
    thread: "desconhecido",

    messages: [
      {
        id: "d3m1",
        from: "desconhecido",
        text: "Vamos dizer que fui prejudicado pelo seu sumiço.",
        typingMs: 2800,
      },
    ],

    choices: [
      // ...
    ],
  },
];