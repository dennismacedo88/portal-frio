// Serviços confirmados pelo dono. Descrições são definições, sem promessas de prazo ou garantia.

export type ServicoId = "instalacao" | "manutencao" | "limpeza" | "pmoc";

export type Servico = {
  id: ServicoId;
  nome: string;
  descricao: string;
  /** Trecho usado na mensagem do WhatsApp: "Gostaria de pedir ..." */
  pedido: string;
};

export const SERVICOS: readonly Servico[] = [
  {
    id: "instalacao",
    nome: "Instalação",
    descricao: "Instalação de ar-condicionado split na sua casa ou empresa.",
    pedido: "instalação de ar-condicionado",
  },
  {
    id: "manutencao",
    nome: "Manutenção",
    descricao: "Manutenção preventiva e corretiva para o aparelho voltar a gelar.",
    pedido: "manutenção de ar-condicionado",
  },
  {
    id: "limpeza",
    nome: "Limpeza e higienização",
    descricao: "Limpeza da evaporadora e da condensadora, com higienização.",
    pedido: "limpeza e higienização de ar-condicionado",
  },
  {
    id: "pmoc",
    nome: "PMOC",
    descricao: "Plano de Manutenção, Operação e Controle para empresas.",
    pedido: "PMOC (Plano de Manutenção, Operação e Controle)",
  },
];
