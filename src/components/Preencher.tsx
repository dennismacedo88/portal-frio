import { IconeFoto } from "@/components/Icones";

// Placeholder visível para dado que o dono ainda não passou. Some antes do lançamento.

export function Preencher({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block rounded-md border border-dashed border-preencher-borda bg-preencher-fundo px-2 py-0.5 text-[15px] font-semibold text-preencher-texto">
      [PREENCHER: {children}]
    </span>
  );
}

export function PreencherFoto({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-3 border-2 border-dashed border-preencher-borda bg-preencher-fundo p-6 text-center text-preencher-texto ${className}`}
    >
      <IconeFoto className="size-10" />
      <p className="max-w-[22rem] text-[16px] font-semibold">[PREENCHER: {children}]</p>
    </div>
  );
}
