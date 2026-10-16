import { formatarBtu, formatarFaixaBtu } from "./btu";

// Descrição serializável da mensagem: pode ir de Server para Client Component.
export type MensagemSpec =
  | { tipo: "geral" }
  | { tipo: "produto"; marca: string; btuMin: number; btuMax: number }
  | { tipo: "servico"; pedido: string }
  | {
      tipo: "calculadora";
      area: number;
      pessoas: number;
      sol: boolean;
      eletronicos: number;
      recomendado: number | null;
      limite: number;
    };

function plural(n: number, singular: string, pluralForma: string) {
  return `${n} ${n === 1 ? singular : pluralForma}`;
}

export function montarMensagem(cidade: string, spec: MensagemSpec): string {
  const oi = `Olá, PortalFrio ${cidade}!`;
  switch (spec.tipo) {
    case "produto":
      return `${oi} Tenho interesse nos ar-condicionados ${spec.marca} (${formatarFaixaBtu(spec.btuMin, spec.btuMax)}). Pode me passar as opções e mais informações?`;
    case "servico":
      return `${oi} Gostaria de pedir ${spec.pedido}. Pode me passar mais informações?`;
    case "calculadora": {
      const ambiente = `ambiente de ${String(spec.area).replace(".", ",")} m², ${plural(spec.pessoas, "pessoa", "pessoas")}, ${spec.sol ? "com" : "sem"} sol da tarde, ${plural(spec.eletronicos, "eletrônico", "eletrônicos")}`;
      const resultado =
        spec.recomendado === null
          ? `A estimativa passou de ${formatarBtu(spec.limite)}.`
          : `A estimativa deu ${formatarBtu(spec.recomendado)}.`;
      return `${oi} Usei a calculadora do site: ${ambiente}. ${resultado} Pode me ajudar a escolher o aparelho?`;
    }
    case "geral":
      return `${oi} Vim pelo site e gostaria de mais informações.`;
  }
}
