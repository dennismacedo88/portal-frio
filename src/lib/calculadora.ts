// Estimativa de BTUs pela regra prática de mercado (aprovada pelo dono como está).

export const BTU_POR_M2 = 600;
export const BTU_POR_M2_COM_SOL = 800;
export const BTU_POR_PESSOA_EXTRA = 600;
export const BTU_POR_ELETRONICO = 600;

/** Capacidades sugeridas, dentro da faixa da vitrine (9.000 a 24.000). */
export const CAPACIDADES = [9000, 12000, 18000, 24000] as const;
export const CAPACIDADE_MAXIMA = CAPACIDADES[CAPACIDADES.length - 1];

export const AREA_MIN = 1;
export const AREA_MAX = 200;

export type EntradaCalculo = {
  area: number;
  pessoas: number;
  sol: boolean;
  eletronicos: number;
};

export type ResultadoCalculo = {
  estimado: number;
  /** null quando passa da maior capacidade: orientar a chamar no WhatsApp. */
  recomendado: number | null;
};

export function estimarBtu({ area, pessoas, sol, eletronicos }: EntradaCalculo): ResultadoCalculo {
  const base = area * (sol ? BTU_POR_M2_COM_SOL : BTU_POR_M2);
  const estimado =
    base + Math.max(0, pessoas - 1) * BTU_POR_PESSOA_EXTRA + Math.max(0, eletronicos) * BTU_POR_ELETRONICO;
  const recomendado = CAPACIDADES.find((c) => c >= estimado) ?? null;
  return { estimado: Math.round(estimado), recomendado };
}
