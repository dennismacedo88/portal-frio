"use client";

import { getUnidade } from "@/config/unidades";
import { useUnidade } from "./UnidadeProvider";

export function UnidadeChip() {
  const { unidade, abrirSeletor } = useUnidade();
  if (!unidade) return null;

  return (
    <p className="inline-flex items-center gap-3 rounded-lg border border-linha bg-white py-1.5 pl-4 pr-1.5 text-[15px] text-texto">
      <span>
        Atendimento: <strong className="text-tinta">{getUnidade(unidade).cidade}</strong>
      </span>
      <button
        type="button"
        onClick={() => abrirSeletor(null)}
        className="rounded-md bg-gelo px-3 py-2 text-[15px] font-semibold text-azul hover:bg-azul hover:text-white"
      >
        Trocar
      </button>
    </p>
  );
}
