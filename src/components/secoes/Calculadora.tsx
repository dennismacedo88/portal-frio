"use client";

import { useEffect, useId, useState } from "react";
import { animate, motion, useMotionValue, useTransform } from "motion/react";
import {
  AREA_MAX,
  AREA_MIN,
  BTU_POR_ELETRONICO,
  BTU_POR_M2,
  BTU_POR_M2_COM_SOL,
  BTU_POR_PESSOA_EXTRA,
  CAPACIDADES,
  CAPACIDADE_MAXIMA,
  estimarBtu,
} from "@/lib/calculadora";
import { formatarBtu, formatarNumero } from "@/lib/btu";
import { WhatsAppAction } from "@/components/WhatsAppAction";
import { IconeConversa } from "@/components/Icones";
import { Reveal, SUAVE } from "@/components/motion/Movimento";

function inteiro(valor: string, min: number, max: number): number | null {
  const n = Number(valor);
  return Number.isInteger(n) && n >= min && n <= max ? n : null;
}

/** Número que "rola" até o novo valor em vez de trocar de uma vez. */
function NumeroAnimado({ valor }: { valor: number }) {
  const mv = useMotionValue(valor);
  const texto = useTransform(mv, (v) => formatarNumero(v));
  useEffect(() => {
    const controle = animate(mv, valor, { duration: 0.6, ease: SUAVE });
    return () => controle.stop();
  }, [mv, valor]);
  return <motion.span>{texto}</motion.span>;
}

// Escala do medidor: de 6.000 a 26.000 BTUs.
const ESCALA_MIN = 6000;
const ESCALA_MAX = 26000;
const pct = (btu: number) => Math.min(100, Math.max(0, ((btu - ESCALA_MIN) / (ESCALA_MAX - ESCALA_MIN)) * 100));

export function Calculadora() {
  const id = useId();
  const [area, setArea] = useState("12");
  const [pessoas, setPessoas] = useState("2");
  const [eletronicos, setEletronicos] = useState("1");
  const [sol, setSol] = useState(false);

  const areaNum = Number(area.replace(",", "."));
  const areaOk = area.trim() !== "" && Number.isFinite(areaNum) && areaNum >= AREA_MIN && areaNum <= AREA_MAX;
  const pessoasNum = inteiro(pessoas, 1, 30);
  const eletronicosNum = inteiro(eletronicos, 0, 20);
  const valido = areaOk && pessoasNum !== null && eletronicosNum !== null;
  const resultado = valido
    ? estimarBtu({ area: areaNum, pessoas: pessoasNum, sol, eletronicos: eletronicosNum })
    : null;

  const campo =
    "mt-2 h-13 w-full rounded-2xl border-2 border-linha bg-white px-4 text-[17px] text-tinta transition-colors placeholder:text-suave focus:border-azul focus:outline-none";

  return (
    <section id="calculadora" aria-labelledby="calc-titulo" className="bg-gelo py-20 md:py-28">
      <div className="conteudo grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal>
          <h2 id="calc-titulo" className="titulo-secao text-tinta">
            Quantos <span className="text-azul">BTUs</span> o seu ambiente pede?
          </h2>
          <p className="mt-6 max-w-[32rem] text-lg text-texto">
            Uma conta rápida para ter ideia da capacidade do aparelho. É só uma estimativa: a visita técnica confirma o
            modelo certo para o seu ambiente.
          </p>
          <p className="mt-6 max-w-[32rem] text-[15px] text-suave">
            Como calculamos: {formatarNumero(BTU_POR_M2)} BTUs por m² ({formatarNumero(BTU_POR_M2_COM_SOL)} se bate sol à
            tarde), mais {formatarNumero(BTU_POR_PESSOA_EXTRA)} por pessoa além da primeira e{" "}
            {formatarNumero(BTU_POR_ELETRONICO)} por eletrônico ligado.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-[2rem] border border-gelo-borda bg-white p-6 sm:p-8">
            <form className="grid gap-5 sm:grid-cols-2" onSubmit={(e) => e.preventDefault()} noValidate>
              <label className="text-[16px] font-semibold text-tinta sm:col-span-2" htmlFor={`${id}-area`}>
                Tamanho do ambiente (m²)
                <input
                  id={`${id}-area`}
                  inputMode="decimal"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  aria-invalid={!areaOk}
                  aria-describedby={`${id}-area-ajuda`}
                  className={campo}
                />
                <span id={`${id}-area-ajuda`} className="mt-1 block text-[14px] font-normal text-suave">
                  Largura × comprimento. Ex.: 3 m × 4 m = 12 m².
                </span>
              </label>

              <label className="text-[16px] font-semibold text-tinta" htmlFor={`${id}-pessoas`}>
                Pessoas no ambiente
                <input
                  id={`${id}-pessoas`}
                  type="number"
                  min={1}
                  max={30}
                  value={pessoas}
                  onChange={(e) => setPessoas(e.target.value)}
                  aria-invalid={pessoasNum === null}
                  className={campo}
                />
              </label>

              <label className="text-[16px] font-semibold text-tinta" htmlFor={`${id}-eletronicos`}>
                Eletrônicos ligados
                <input
                  id={`${id}-eletronicos`}
                  type="number"
                  min={0}
                  max={20}
                  value={eletronicos}
                  onChange={(e) => setEletronicos(e.target.value)}
                  aria-invalid={eletronicosNum === null}
                  aria-describedby={`${id}-ele-ajuda`}
                  className={campo}
                />
                <span id={`${id}-ele-ajuda`} className="mt-1 block text-[14px] font-normal text-suave">
                  TV, computador, geladeira.
                </span>
              </label>

              <fieldset className="sm:col-span-2">
                <legend className="text-[16px] font-semibold text-tinta">Bate sol à tarde?</legend>
                <div className="relative mt-2 grid grid-cols-2 gap-3">
                  {[
                    { v: false, r: "Não" },
                    { v: true, r: "Sim" },
                  ].map((o) => (
                    <label
                      key={o.r}
                      className={`relative flex h-13 cursor-pointer items-center justify-center rounded-2xl border-2 text-[17px] font-semibold transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-azul ${
                        sol === o.v ? "border-transparent text-white" : "border-linha text-texto hover:border-azul"
                      }`}
                    >
                      {sol === o.v && (
                        <motion.span
                          layoutId="sol-fundo"
                          aria-hidden="true"
                          className="absolute inset-0 rounded-[0.85rem] bg-azul"
                          transition={{ duration: 0.35, ease: SUAVE }}
                        />
                      )}
                      <input
                        type="radio"
                        name={`${id}-sol`}
                        className="sr-only"
                        checked={sol === o.v}
                        onChange={() => setSol(o.v)}
                      />
                      <span className="relative">{o.r}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            </form>

            <div className="mt-6 rounded-[1.5rem] bg-gelo p-5 sm:p-7" aria-live="polite">
              {!resultado ? (
                <div className="rounded-xl border-2 border-azul/30 bg-white px-4 py-3">
                  <p className="text-[16px] font-semibold text-tinta">
                    Confira os campos: área entre {AREA_MIN} e {AREA_MAX} m², pelo menos 1 pessoa.
                  </p>
                </div>
              ) : (
                <>
                  {resultado.recomendado !== null ? (
                    <>
                      <p className="text-[16px] font-semibold text-texto">Capacidade sugerida</p>
                      <p className="mt-1 font-display text-[52px] font-extrabold leading-none tracking-tight text-azul [font-stretch:112%] sm:text-[68px]">
                        <NumeroAnimado valor={resultado.recomendado} /> <span className="text-[0.4em]">BTUs</span>
                      </p>
                      <p className="mt-3 text-[15px] text-suave">
                        Conta estimada: {formatarBtu(resultado.estimado)}. Estimativa: a visita técnica confirma.
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="font-display text-[28px] font-extrabold leading-tight text-tinta">
                        Acima de {formatarBtu(CAPACIDADE_MAXIMA)}
                      </p>
                      <p className="mt-2 text-[16px] text-texto">
                        Conta estimada: {formatarBtu(resultado.estimado)}. Para esse tamanho, chame no WhatsApp que a gente
                        avalia o ambiente com você.
                      </p>
                    </>
                  )}

                  {/* Medidor: o marcador desliza até a estimativa; as paradas são as capacidades. */}
                  <div className="mt-6" aria-hidden="true">
                    <div className="relative h-3 rounded-full bg-gelo-borda">
                      {CAPACIDADES.map((c) => (
                        <span
                          key={c}
                          className="absolute top-1/2 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white ring-1 ring-azul/40"
                          style={{ left: `${pct(c)}%` }}
                        />
                      ))}
                      <motion.span
                        className="absolute top-1/2 size-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-[5px] border-white bg-azul shadow-[0_6px_16px_rgb(1_93_192/0.4)]"
                        animate={{ left: `${pct(resultado.estimado)}%` }}
                        transition={{ type: "spring", stiffness: 120, damping: 16 }}
                      />
                    </div>
                    <div className="relative mt-2 h-5 text-[13px] font-semibold tabular-nums text-suave">
                      {CAPACIDADES.map((c) => (
                        <span key={c} className="absolute -translate-x-1/2" style={{ left: `${pct(c)}%` }}>
                          {c / 1000}k
                        </span>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {resultado && pessoasNum !== null && eletronicosNum !== null && (
                <WhatsAppAction
                  mensagem={{
                    tipo: "calculadora",
                    area: areaNum,
                    pessoas: pessoasNum,
                    sol,
                    eletronicos: eletronicosNum,
                    recomendado: resultado.recomendado,
                    limite: CAPACIDADE_MAXIMA,
                  }}
                  className="btn btn-whats mt-5 h-14 w-full text-[17px]"
                >
                  <IconeConversa className="size-5" />
                  Mandar resultado no WhatsApp
                </WhatsAppAction>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
