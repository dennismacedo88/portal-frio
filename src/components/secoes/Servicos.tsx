"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { SERVICOS, type ServicoId } from "@/data/servicos";
import { WhatsAppAction } from "@/components/WhatsAppAction";
import { IconeSeta } from "@/components/Icones";
import { Reveal, SUAVE } from "@/components/motion/Movimento";
import { IlustracaoServico } from "./IlustracaoServico";

// Cada serviço tem o seu "clima": a seção inteira troca de cor ao escolher.
// bg/fg/suave: fundo e textos; acento: detalhes; painel: cartão da ilustração.
const TEMAS: Record<ServicoId, { bg: string; fg: string; suave: string; acento: string; painel: string; clima: string }> = {
  instalacao: { bg: "#0a4db0", fg: "#ffffff", suave: "rgb(255 255 255 / 0.82)", acento: "#9fd0ff", painel: "#eaf3ff", clima: "Novo ambiente" },
  manutencao: { bg: "#061633", fg: "#ffffff", suave: "rgb(255 255 255 / 0.8)", acento: "#59a8f7", painel: "#e4ecf8", clima: "Voltar a gelar" },
  limpeza: { bg: "#cfe9fa", fg: "#051d4a", suave: "#33425a", acento: "#015dc0", painel: "#ffffff", clima: "Ar mais limpo" },
  pmoc: { bg: "#141a29", fg: "#ffffff", suave: "rgb(255 255 255 / 0.8)", acento: "#ff7a82", painel: "#e9ecf3", clima: "Para empresas" },
};

export function Servicos() {
  const [ativo, setAtivo] = useState(0);
  const abas = useRef<(HTMLButtonElement | null)[]>([]);
  const servico = SERVICOS[ativo];
  const tema = TEMAS[servico.id];

  function teclas(e: React.KeyboardEvent) {
    const passo = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!passo) return;
    e.preventDefault();
    const proximo = (ativo + passo + SERVICOS.length) % SERVICOS.length;
    setAtivo(proximo);
    abas.current[proximo]?.focus();
  }

  return (
    <section
      id="servicos"
      aria-labelledby="servicos-titulo"
      className="relative overflow-hidden py-20 transition-colors duration-700 md:py-28"
      style={{ backgroundColor: tema.bg, color: tema.fg }}
    >
      {/* Círculos de fundo que mudam de cor junto com o tema. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <motion.div
          animate={{ backgroundColor: tema.acento, x: ativo * 24, y: ativo * -12 }}
          transition={{ duration: 1.1, ease: SUAVE }}
          className="absolute -right-32 -top-32 size-[34rem] rounded-full opacity-[0.18] blur-3xl"
        />
        <motion.div
          animate={{ backgroundColor: tema.acento, x: ativo * -20 }}
          transition={{ duration: 1.1, ease: SUAVE }}
          className="absolute -bottom-40 -left-24 size-[28rem] rounded-full opacity-[0.14] blur-3xl"
        />
      </div>

      <div className="conteudo relative">
        <Reveal>
          <h2 id="servicos-titulo" className="titulo-secao max-w-[16ch]">
            Escolha o serviço. A gente cuida do <span className="acento">clima</span>.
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
                  className="group relative flex items-baseline gap-5 border-t py-5 text-left transition-[opacity,padding] duration-500 md:gap-8 md:py-7"
                  style={{
                    borderColor: "color-mix(in srgb, currentColor 22%, transparent)",
                    opacity: sel ? 1 : 0.5,
                    paddingLeft: sel ? "0.75rem" : "0",
                  }}
                >
                  <span className="font-display text-[15px] font-bold tabular-nums" style={{ color: tema.acento }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-[2rem] font-extrabold leading-none tracking-tight [font-stretch:112%] sm:text-5xl lg:text-[3.4rem]">
                    {s.nome}
                  </span>
                  {sel && (
                    <motion.span
                      layoutId="servico-barra"
                      aria-hidden="true"
                      className="absolute -left-0 top-0 h-[3px] w-full"
                      style={{ backgroundColor: tema.acento }}
                      transition={{ duration: 0.6, ease: SUAVE }}
                    />
                  )}
                </button>
              );
            })}
            <span aria-hidden="true" className="border-t" style={{ borderColor: "color-mix(in srgb, currentColor 22%, transparent)" }} />
          </div>

          <div id="painel-servico" role="tabpanel" aria-labelledby={`aba-${servico.id}`} tabIndex={0} className="relative">
            <div
              className="relative overflow-hidden rounded-[2rem] p-6 shadow-[0_50px_90px_-40px_rgb(0_0_0/0.65)] transition-colors duration-700 sm:p-8"
              style={{ backgroundColor: tema.painel, color: "#051d4a" }}
            >
              <p
                aria-hidden="true"
                className="absolute right-5 top-2 select-none font-display text-[9rem] font-black leading-none opacity-[0.07] sm:text-[12rem]"
              >
                {String(ativo + 1).padStart(2, "0")}
              </p>
              <p className="relative text-[13px] font-bold uppercase tracking-[0.16em]" style={{ color: tema.bg === "#cfe9fa" ? "#015dc0" : "#33425a" }}>
                {tema.clima}
              </p>

              <div className="relative mt-4 grid min-h-[190px] place-items-center sm:min-h-[240px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={servico.id}
                    initial={{ opacity: 0, scale: 0.85, y: 24, filter: "blur(6px)" }}
                    animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, scale: 1.08, y: -16, filter: "blur(6px)" }}
                    transition={{ duration: 0.45, ease: SUAVE }}
                    className="w-full max-w-[420px]"
                  >
                    <motion.div
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    >
                      <IlustracaoServico id={servico.id} className="h-auto w-full" />
                    </motion.div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={servico.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4, ease: SUAVE }}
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
