// Única fonte dos números de WhatsApp e do horário. Só dígitos: 55 + DDD + número (13 dígitos).
// Endereço NÃO é exibido no site (decisão do dono): só cidade/UF e telefone.

export type UnidadeId = "parnaiba" | "teresina";

export type Unidade = {
  id: UnidadeId;
  cidade: string;
  uf: string;
  whatsapp: string;
};

/** Horário confirmado pelo dono, igual nas duas unidades. Nada sobre domingo ou feriados. */
export const HORARIO_ATENDIMENTO = "Seg a Sáb, das 8h às 18h";

/** Mesmo horário para dados estruturados (openingHours do schema.org). */
export const HORARIO_SCHEMA = "Mo-Sa 08:00-18:00";

export const UNIDADES: readonly Unidade[] = [
  {
    id: "parnaiba",
    cidade: "Parnaíba",
    uf: "PI",
    whatsapp: "5586995127296",
  },
  {
    id: "teresina",
    cidade: "Teresina",
    uf: "PI",
    whatsapp: "5586994240073",
  },
];

export function getUnidade(id: UnidadeId): Unidade {
  const unidade = UNIDADES.find((u) => u.id === id);
  if (!unidade) throw new Error(`Unidade desconhecida: ${id}`);
  return unidade;
}

export function isUnidadeId(valor: unknown): valor is UnidadeId {
  return UNIDADES.some((u) => u.id === valor);
}
