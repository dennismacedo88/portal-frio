import { MARCAS } from "@/data/produtos";

export function Marcas() {
  return (
    <section aria-labelledby="marcas-titulo" className="border-t border-linha py-14 md:py-16">
      <div className="conteudo flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-16">
        <h2 id="marcas-titulo" className="shrink-0 font-display text-2xl font-extrabold text-tinta md:text-[28px]">
          Marcas que trabalhamos
        </h2>
        <ul className="flex flex-wrap items-center gap-x-10 gap-y-4">
          {MARCAS.map((m) => (
            <li key={m} className="font-display text-[28px] font-extrabold tracking-tight text-navy md:text-[32px]">
              {m}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
