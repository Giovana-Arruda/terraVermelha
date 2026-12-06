import type { CaseDefinition } from "../types";
import { terraVermelha } from "./terraVermelha";

/** Registre aqui cada caso novo: adicionar um arquivo em story/ e listá-lo basta. */
export const cases: CaseDefinition[] = [terraVermelha];

export const defaultCase = terraVermelha;

export const getCase = (caseId: string): CaseDefinition =>
  cases.find((item) => item.id === caseId) ?? defaultCase;
