"use client";

import { useId, useState } from "react";
import {
  AREA_MAX,
  AREA_MIN,
  BTU_POR_ELETRONICO,
  BTU_POR_M2,
  BTU_POR_M2_COM_SOL,
  BTU_POR_PESSOA_EXTRA,
  CAPACIDADE_MAXIMA,
  estimarBtu,
} from "@/lib/calculadora";
import { formatarBtu, formatarNumero } from "@/lib/btu";
import { WhatsAppAction } from "@/components/WhatsAppAction";
import { IconeConversa } from "@/components/Icones";

function inteiro(valor: string, min: number, max: number): number | null {
  const n = Number(valor);
  return Number.isInteger(n) && n >= min && n <= max ? n : null;
}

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
    "mt-2 h-12 w-full rounded-lg border-2 border-linha bg-white px-4 text-[17px] text-tinta focus:border-azul focus:outline-none";

  return (
    <section id="calculadora" aria-labelledby="calc-titulo" className="border-t border-linha py-16 md:py-20">
      <div className="conteudo grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <h2 id="calc-titulo" className="titulo-secao">
            Calculadora de BTUs
          </h2>
          <p className="mt-3 max-w-[32rem] text-lg text-texto">
            Uma conta rápida para ter ideia da capacidade do aparelho. É só uma estimativa: a visita técnica confirma o
            modelo certo para o seu ambiente.
          </p>
          <p className="mt-6 max-w-[32rem] text-[15px] text-suave">
            Como calculamos: {formatarNumero(BTU_POR_M2)} BTUs por m² ({formatarNumero(BTU_POR_M2_COM_SOL)} se bate sol à
            tarde), mais {formatarNumero(BTU_POR_PESSOA_EXTRA)} por pessoa além da primeira e{" "}
            {formatarNumero(BTU_POR_ELETRONICO)} por eletrônico ligado.
          </p>
        </div>

        <div className="rounded-2xl border border-gelo-borda bg-gelo p-6 sm:p-8">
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
              <div className="mt-2 grid grid-cols-2 gap-3">
                {[
                  { v: false, r: "Não" },
                  { v: true, r: "Sim" },
                ].map((o) => (
                  <label
                    key={o.r}
                    className={`flex h-12 cursor-pointer items-center justify-center rounded-lg border-2 text-[17px] font-semibold has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-gelo-foco ${
                      sol === o.v ? "border-azul bg-azul text-white" : "border-linha bg-white text-tinta"
                    }`}
                  >
                    <input
                      type="radio"
                      name={`${id}-sol`}
                      className="sr-only"
                      checked={sol === o.v}
                      onChange={() => setSol(o.v)}
                    />
                    {o.r}
                  </label>
                ))}
              </div>
            </fieldset>
          </form>

          <div className="mt-6 rounded-xl border border-linha bg-white p-5 sm:p-6" aria-live="polite">
            {!resultado ? (
              <p className="text-[17px] font-semibold text-vermelho">
                Confira os campos: área entre {AREA_MIN} e {AREA_MAX} m², pelo menos 1 pessoa.
              </p>
            ) : resultado.recomendado !== null ? (
              <>
                <p className="text-[16px] font-semibold text-texto">Capacidade sugerida</p>
                <p className="mt-1 font-display text-[44px] font-extrabold leading-none text-azul sm:text-5xl">
                  {formatarBtu(resultado.recomendado)}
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
                  Conta estimada: {formatarBtu(resultado.estimado)}. Para esse tamanho, chame no WhatsApp que a gente avalia
                  o ambiente com você.
                </p>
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
                className="btn btn-whats mt-5 h-13 w-full text-[17px]"
              >
                <IconeConversa className="size-5" />
                Mandar resultado no WhatsApp
              </WhatsAppAction>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
