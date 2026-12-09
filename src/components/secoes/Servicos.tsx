"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { SERVICOS } from "@/data/servicos";
import { WhatsAppAction } from "@/components/WhatsAppAction";
import { IconeSeta } from "@/components/Icones";
import { Reveal, SUAVE } from "@/components/motion/Movimento";
import { IlustracaoServico } from "./IlustracaoServico";

// A seção mantém sempre a mesma cor: só o conteúdo da aba troca.
export function Servicos() {
  const [ativo, setAtivo] = useState(0);
  const abas = useRef<(HTMLButtonElement | null)[]>([]);
  const servico = SERVICOS[ativo];

  function teclas(e: React.KeyboardEvent) {
    const passo = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!passo) return;
    e.preventDefault();
    const proximo = (ativo + passo + SERVICOS.length) % SERVICOS.length;
    setAtivo(proximo);
    abas.current[proximo]?.focus();
  }

  return (
    <section id="servicos" aria-labelledby="servicos-titulo" className="bg-white py-20 md:py-28">
      <div className="conteudo">
        <Reveal>
          <h2 id="servicos-titulo" className="titulo-secao max-w-[16ch] text-tinta">
            Escolha o serviço. A gente cuida do <span className="text-azul">clima</span>.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <div role="tablist" aria-label="Serviços" aria-orientation="vertical" onKeyDown={teclas} className="flex flex-col">
            {SERVICOS.map((s, i) => {
              const sel = i === ativo;
              return (
                <button
                  key={s.id}
                  ref={(el) => {
                    abas.current[i] = el;
                  }}
                  role="tab"
                  id={`aba-${s.id}`}
                  aria-selected={sel}
                  aria-controls="painel-servico"
                  tabIndex={sel ? 0 : -1}
                  onClick={() => setAtivo(i)}
                  onMouseEnter={(e) => {
                    if (window.matchMedia("(hover: hover)").matches && e.currentTarget.matches(":hover")) setAtivo(i);
                  }}
                  className="group relative flex items-baseline gap-5 border-t border-linha py-5 text-left transition-opacity duration-300 md:gap-8 md:py-7"
                  style={{ opacity: sel ? 1 : 0.55 }}
                >
                  <span className="font-display text-[15px] font-bold tabular-nums text-azul">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-[2rem] font-extrabold leading-none tracking-tight text-tinta [font-stretch:112%] sm:text-5xl lg:text-[3.4rem]">
                    {s.nome}
                  </span>
                  {sel && (
                    <motion.span
                      layoutId="servico-barra"
                      aria-hidden="true"
                      className="absolute -left-0 top-0 h-[3px] w-full bg-azul"
                      transition={{ duration: 0.4, ease: SUAVE }}
                    />
                  )}
                </button>
              );
            })}
            <span aria-hidden="true" className="border-t border-linha" />
          </div>

          <div id="painel-servico" role="tabpanel" aria-labelledby={`aba-${servico.id}`} tabIndex={0} className="relative">
            <div className="relative overflow-hidden rounded-[2rem] bg-gelo p-6 sm:p-8">
              <div className="relative grid min-h-[190px] place-items-center sm:min-h-[240px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={servico.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3, ease: SUAVE }}
                    className="w-full max-w-[420px]"
                  >
                    <IlustracaoServico id={servico.id} className="h-auto w-full" />
                  </motion.div>
                </AnimatePresence>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={servico.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, ease: SUAVE }}
                  className="relative mt-6"
                >
                  <p className="max-w-[30rem] text-[18px] leading-snug text-texto">{servico.descricao}</p>
                  <WhatsAppAction
                    mensagem={{ tipo: "servico", pedido: servico.pedido }}
                    className="btn btn-whats mt-6 h-14 px-7 text-[17px]"
                  >
                    Pedir pelo WhatsApp
                    <IconeSeta className="size-5" />
                  </WhatsAppAction>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
