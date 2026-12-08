import { MARCAS } from "@/data/produtos";

// Faixa contínua com os nomes das marcas (texto, sem logos). A segunda cópia é só visual.
export function Marcas() {
  const lista = (oculto: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={oculto || undefined}>
      {MARCAS.map((m) => (
        <li key={m} className="flex items-center">
          <span className="px-8 font-display text-[44px] font-extrabold uppercase tracking-tight text-navy [font-stretch:120%] md:px-12 md:text-[72px]">
            {m}
          </span>
          <span aria-hidden="true" className="acento text-[44px] text-azul md:text-[72px]">
            ✻
          </span>
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-labelledby="marcas-titulo" className="faixa relative overflow-hidden bg-white pb-14 pt-16 md:pb-20 md:pt-24">
      <h2 id="marcas-titulo" className="conteudo mb-6 text-[15px] font-bold uppercase tracking-[0.18em] text-suave">
        Marcas que trabalhamos
      </h2>
      <div className="faixa-trilho flex">
        {lista(false)}
        {lista(true)}
      </div>
    </section>
  );
}
