"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { WhatsAppAction } from "@/components/WhatsAppAction";
import { IconeConversa, IconeSeta } from "@/components/Icones";
import { UNIDADES, getUnidade, type UnidadeId } from "@/config/unidades";
import { SUAVE } from "@/components/motion/Movimento";

// Fotos das cidades (cópias otimizadas em public/images/cidades).
// posicao: enquadramento do object-cover para não cortar o monumento.
const FOTOS_CIDADES: readonly {
  unidade: UnidadeId;
  src: string;
  alt: string;
  posicao: string;
}[] = [
  {
    unidade: "parnaiba",
    src: "/images/cidades/parnaiba-porto-das-barcas.jpg",
    alt: "Porto das Barcas, em Parnaíba, Piauí",
    posicao: "55% 50%",
  },
  {
    unidade: "teresina",
    src: "/images/cidades/teresina-ponte-estaiada.jpg",
    alt: "Ponte Estaiada, em Teresina, Piauí",
    posicao: "25% 50%",
  },
];

export function Hero() {
  const cidades = UNIDADES.map((u) => u.cidade).join(" e ");
  const secao = useRef<HTMLElement>(null);

  // Parallax leve na rolagem: o texto e as fotos se deslocam em velocidades diferentes.
  const { scrollYProgress } = useScroll({ target: secao, offset: ["start start", "end start"] });
  const textoY = useTransform(scrollYProgress, [0, 1], [0, 40]);
  const visualY = useTransform(scrollYProgress, [0, 1], [0, -30]);

  return (
    <section ref={secao} id="inicio" aria-labelledby="hero-titulo" className="relative bg-white">
      <div className="conteudo grid items-center gap-12 pb-16 pt-28 md:pt-36 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pb-24">
        <motion.div style={{ y: textoY }}>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: SUAVE }}
            className="inline-flex items-center gap-3 rounded-full border border-linha bg-gelo py-2 pl-3 pr-5 text-[15px] font-semibold text-texto"
          >
            <span className="size-2.5 rounded-full bg-azul" />
            {cidades} · Piauí
          </motion.p>

          <motion.h1
            id="hero-titulo"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: SUAVE, delay: 0.1 }}
            className="mt-6 max-w-[15ch] text-balance font-display text-[2rem] font-extrabold leading-[1.05] tracking-[-0.02em] text-tinta [font-stretch:112%] min-[360px]:text-[2.5rem] sm:text-[3.4rem] lg:text-[4rem]"
          >
            Ar-condicionado instalado, limpo e <span className="text-azul">gelando</span> em {cidades}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: SUAVE, delay: 0.2 }}
            className="mt-6 max-w-[34rem] text-lg text-texto"
          >
            Instalação, manutenção, limpeza e PMOC. Chame a unidade mais perto de você pelo WhatsApp e combine o
            serviço.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: SUAVE, delay: 0.3 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <WhatsAppAction mensagem={{ tipo: "geral" }} className="btn btn-whats h-14 px-8 text-[18px]">
              <IconeConversa className="size-6" />
              Chamar no WhatsApp
            </WhatsAppAction>
            <a href="#aparelhos" className="btn btn-contorno h-14 px-8 text-[18px]">
              Ver aparelhos
              <IconeSeta className="size-5" />
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: visualY }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: SUAVE, delay: 0.15 }}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5"
        >
          {FOTOS_CIDADES.map((f) => {
            const u = getUnidade(f.unidade);
            return (
              <WhatsAppAction
                key={f.unidade}
                unidade={f.unidade}
                mensagem={{ tipo: "geral" }}
                aria-label={`${u.cidade}: chamar a unidade no WhatsApp`}
                className="group relative block aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-gelo shadow-[0_24px_50px_-28px_rgb(2_10_27/0.4)] transition-transform duration-300 hover:-translate-y-1"
              >
                <Image
                  src={f.src}
                  alt={f.alt}
                  fill
                  preload={f.unidade === "parnaiba"}
                  sizes="(min-width: 1024px) 270px, (min-width: 640px) 40vw, 44vw"
                  className="object-cover"
                  style={{ objectPosition: f.posicao }}
                />
                <span className="absolute inset-0 bg-gradient-to-t from-tinta/80 via-transparent to-transparent" />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4 text-white">
                  <span className="font-display text-[18px] font-extrabold leading-none sm:text-[22px]">
                    {u.cidade}
                  </span>
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white text-tinta transition-transform duration-300 group-hover:translate-x-1">
                    <IconeSeta className="size-4" />
                  </span>
                </span>
              </WhatsAppAction>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
