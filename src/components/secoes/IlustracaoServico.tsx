import type { ServicoId } from "@/data/servicos";

// Ilustrações no estilo do mascote: contorno grosso navy e cores chapadas da logo.
const NAVY = "#051D4A";
const AZUL = "#015DC0";
const CLARO = "#59A8F7";
const PRATA = "#BDBEC0";
const VERMELHO = "#C5010A";

const traco = { stroke: NAVY, strokeWidth: 3, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

export function IlustracaoServico({ id, className }: { id: ServicoId; className?: string }) {
  return (
    <svg viewBox="0 0 120 72" className={className} aria-hidden="true">
      {id === "instalacao" && (
        <>
          <rect x="6" y="10" width="78" height="30" rx="7" fill="#fff" {...traco} />
          <path d="M14 32h62" {...traco} fill="none" />
          <circle cx="72" cy="19" r="2.5" fill={AZUL} />
          <path d="M84 25h14v34" fill="none" {...traco} />
          <path d="M92 44l14-14 6 6-14 14z" fill={PRATA} {...traco} />
          <circle cx="111" cy="31" r="6" fill={PRATA} {...traco} />
          <path d="M10 56h44" stroke={CLARO} strokeWidth="5" strokeLinecap="round" />
        </>
      )}
      {id === "manutencao" && (
        <>
          <circle cx="40" cy="38" r="28" fill="#fff" {...traco} />
          <path d="M22 44a20 20 0 0 1 36 0" fill="none" stroke={CLARO} strokeWidth="6" strokeLinecap="round" />
          <path d="M40 40l12-14" {...traco} stroke={VERMELHO} strokeWidth="4" />
          <circle cx="40" cy="40" r="4" fill={NAVY} />
          <rect x="76" y="20" width="16" height="44" rx="5" fill={AZUL} {...traco} />
          <rect x="98" y="30" width="16" height="34" rx="5" fill={CLARO} {...traco} />
          <path d="M68 66h50" {...traco} fill="none" />
        </>
      )}
      {id === "limpeza" && (
        <>
          <rect x="6" y="8" width="74" height="28" rx="7" fill="#fff" {...traco} />
          <path d="M14 29h58" {...traco} fill="none" />
          <path d="M20 46c0 5 8 5 8 0s-4-8-4-8-4 3-4 8zM40 54c0 5 8 5 8 0s-4-8-4-8-4 3-4 8zM60 46c0 5 8 5 8 0s-4-8-4-8-4 3-4 8z" fill={CLARO} {...traco} strokeWidth={2.5} />
          <rect x="92" y="30" width="20" height="36" rx="5" fill={AZUL} {...traco} />
          <path d="M96 30v-8h12v8M108 22h6" fill="none" {...traco} />
          <path d="M86 18l-6-3M86 24h-7M86 12l-5-5" {...traco} stroke={CLARO} />
        </>
      )}
      {id === "pmoc" && (
        <>
          <rect x="24" y="8" width="56" height="60" rx="6" fill="#fff" {...traco} />
          <rect x="40" y="3" width="24" height="12" rx="4" fill={VERMELHO} {...traco} />
          <path d="M34 28l4 4 7-8M34 44l4 4 7-8" fill="none" {...traco} stroke={AZUL} strokeWidth={3.5} />
          <path d="M52 30h18M52 46h18M34 58h36" fill="none" {...traco} />
          <circle cx="100" cy="46" r="14" fill={CLARO} {...traco} />
          <path d="M100 38v8l6 4" fill="none" {...traco} />
        </>
      )}
    </svg>
  );
}
