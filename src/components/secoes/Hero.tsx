"use client";

import Image from "next/image";
import { Fragment, useRef } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { WhatsAppAction } from "@/components/WhatsAppAction";
import { IconeConversa, IconeSeta } from "@/components/Icones";
import { HORARIO_ATENDIMENTO, UNIDADES, getUnidade, type UnidadeId } from "@/config/unidades";
import { FAIXA_VITRINE } from "@/data/produtos";
import { formatarFaixaBtu } from "@/lib/btu";
import { SUAVE } from "@/components/motion/Movimento";

// Fotos das cidades (cópias otimizadas em public/images/cidades).
// posicao: enquadramento do object-cover para não cortar o monumento.
const FOTOS_CIDADES: readonly {
  unidade: UnidadeId;
  src: string;
  alt: string;
  posicao: string;
  /** Posição e tamanho dentro da área do visual (em %), e quanto acompanha o mouse. */
  caixa: string;
  profundidade: number;
}[] = [
  {
    unidade: "parnaiba",
    src: "/images/cidades/parnaiba-porto-das-barcas.jpg",
    alt: "Porto das Barcas, em Parnaíba, Piauí",
    posicao: "55% 50%",
    caixa: "left-0 top-[4%] w-[56%]",
    profundidade: 0.6,
  },
  {
    unidade: "teresina",
    src: "/images/cidades/teresina-ponte-estaiada.jpg",
    alt: "Ponte Estaiada, em Teresina, Piauí",
    posicao: "25% 50%",
    caixa: "right-0 top-[22%] w-[52%]",
    profundidade: 1,
  },
];

// Pontos de geada: posições fixas (sem Math.random) para servidor e navegador baterem.
const GEADA = [
  { l: "6%", t: "18%", s: 6, d: "0s" },
  { l: "14%", t: "62%", s: 4, d: "-2s" },
  { l: "23%", t: "34%", s: 8, d: "-4s" },
  { l: "33%", t: "80%", s: 5, d: "-1s" },
  { l: "41%", t: "12%", s: 5, d: "-3s" },
  { l: "52%", t: "52%", s: 7, d: "-5s" },
  { l: "61%", t: "88%", s: 4, d: "-2.5s" },
  { l: "68%", t: "22%", s: 6, d: "-6s" },
  { l: "77%", t: "70%", s: 8, d: "-1.5s" },
  { l: "86%", t: "40%", s: 5, d: "-3.5s" },
  { l: "93%", t: "14%", s: 4, d: "-4.5s" },
  { l: "96%", t: "84%", s: 6, d: "-0.5s" },
] as const;

/** Camada que se desloca com o mouse proporcional à profundidade (maior = mais perto). */
function Camada({
  x,
  y,
  profundidade,
  className,
  children,
}: {
  x: MotionValue<number>;
  y: MotionValue<number>;
  profundidade: number;
  className?: string;
  children: React.ReactNode;
}) {
  const tx = useTransform(x, (v) => v * -34 * profundidade);
  const ty = useTransform(y, (v) => v * -26 * profundidade);
  return (
    <motion.div style={{ x: tx, y: ty }} className={className}>
      {children}
    </motion.div>
  );
}

export function Hero() {
  const cidades = UNIDADES.map((u) => u.cidade).join(" e ");
  const secao = useRef<HTMLElement>(null);

  // Mouse (só ponteiro "mouse": no toque o visual fica parado) e rolagem.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 55, damping: 18, mass: 0.6 });
  const y = useSpring(my, { stiffness: 55, damping: 18, mass: 0.6 });
  const { scrollYProgress } = useScroll({ target: secao, offset: ["start start", "end start"] });
  const palavraY = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const textoY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const visualY = useTransform(scrollYProgress, [0, 1], [0, -70]);

  return (
    <section
      ref={secao}
      id="inicio"
      aria-labelledby="hero-titulo"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      className="grao relative z-10 isolate overflow-hidden rounded-b-[2.25rem] bg-noite text-white lg:rounded-b-[4rem]"
    >
      {/* Fundo em profundidade: luzes azuis que respiram, malha de geada, palavra gigante em contorno. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="malha absolute inset-0" />
        <div className="respirar absolute -left-[12%] top-[8%] size-[34rem] rounded-full bg-azul/55 blur-[110px]" />
        <div
          className="respirar absolute -right-[10%] top-[30%] size-[30rem] rounded-full bg-gelo-azul/35 blur-[120px]"
          style={{ animationDelay: "-4s" }}
        />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-tinta/70 to-transparent" />
        <motion.p
          style={{ y: palavraY }}
          className="texto-contorno absolute -bottom-[0.18em] left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-display text-[34vw] font-black leading-none tracking-tighter lg:text-[26vw]"
        >
          FRIO
        </motion.p>
        {GEADA.map((g, i) => (
          <span
            key={i}
            className="flutuar absolute rounded-full bg-white/60"
            style={{
              left: g.l,
              top: g.t,
              width: g.s,
              height: g.s,
              animationDelay: g.d,
              animationDuration: `${6 + (i % 4)}s`,
              opacity: 0.25 + (i % 3) * 0.15,
            }}
          />
        ))}
      </div>

      <div className="conteudo grid items-center gap-14 pb-20 pt-28 md:pt-32 lg:min-h-[100svh] lg:grid-cols-[1.08fr_0.92fr] lg:gap-10 lg:pb-24 lg:pt-32">
        <motion.div style={{ y: textoY }}>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: SUAVE }}
            className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/5 py-2 pl-3 pr-5 text-[15px] font-semibold text-white/90"
          >
            <span className="size-2.5 rounded-full bg-azul-claro shadow-[0_0_0_4px_rgb(89_168_247/0.25)]" />
            {cidades} · Piauí
          </motion.p>

          <h1
            id="hero-titulo"
            className="mt-7 max-w-[15ch] text-balance font-display text-[2.35rem] font-extrabold leading-[1.02] tracking-[-0.03em] [font-stretch:114%] min-[360px]:text-[2.75rem] sm:text-6xl lg:text-[4.6rem]"
          >
            {["Ar-condicionado", "instalado,", "limpo", "e"].map((p, i) => (
              <Fragment key={p}>
              <motion.span
                initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.9, ease: SUAVE, delay: 0.12 + i * 0.09 }}
                className="inline-block"
              >
                {p}
              </motion.span>{" "}
              </Fragment>
            ))}
            <motion.span
              initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 1, ease: SUAVE, delay: 0.5 }}
              className="acento inline-block text-azul-claro"
            >
              gelando
            </motion.span>{" "}
            {["em", ...cidades.split(" ")].map((p, i, todos) => (
              <Fragment key={`${p}-${i}`}>
              <motion.span
                initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.9, ease: SUAVE, delay: 0.62 + i * 0.07 }}
                className="inline-block"
              >
                {p}
              </motion.span>
              {i < todos.length - 1 ? " " : null}
              </Fragment>
            ))}
            <span className="sr-only">.</span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: SUAVE, delay: 0.95 }}
            className="mt-7 max-w-[34rem] text-lg text-white/80 md:text-xl"
          >
            Instalação, manutenção, limpeza e PMOC. Chame a unidade mais perto de você pelo WhatsApp e combine o
            serviço.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: SUAVE, delay: 1.08 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <WhatsAppAction mensagem={{ tipo: "geral" }} className="btn btn-whats h-14 px-8 text-[18px]">
              <IconeConversa className="size-6" />
              Chamar no WhatsApp
            </WhatsAppAction>
            <a href="#aparelhos" className="btn btn-claro h-14 px-8 text-[18px]">
              Ver aparelhos
              <IconeSeta className="size-5" />
            </a>
          </motion.div>
        </motion.div>

        {/* Visual em camadas: duas fotos em profundidades diferentes + cartões flutuantes. */}
        <motion.div
          style={{ y: visualY }}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: SUAVE, delay: 0.3 }}
          className="relative mx-auto aspect-[5/6] w-full max-w-[34rem] sm:aspect-[6/5] sm:max-w-[40rem] lg:aspect-[4/5] lg:max-w-none"
        >
          {FOTOS_CIDADES.map((f, i) => {
            const u = getUnidade(f.unidade);
            return (
              <Camada key={f.unidade} x={x} y={y} profundidade={f.profundidade} className={`absolute ${f.caixa}`}>
                <motion.div
                  initial={{ opacity: 0, y: 70 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.1, ease: SUAVE, delay: 0.5 + i * 0.18 }}
                  whileHover={{ scale: 1.035, y: -8 }}
                >
                  <WhatsAppAction
                    unidade={f.unidade}
                    mensagem={{ tipo: "geral" }}
                    aria-label={`${u.cidade}: chamar a unidade no WhatsApp`}
                    className="group relative block aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-navy shadow-[0_40px_80px_-30px_rgb(0_0_0/0.8)] ring-1 ring-white/20"
                  >
                    <Image
                      src={f.src}
                      alt={f.alt}
                      fill
                      preload={i === 0}
                      sizes="(min-width: 1024px) 270px, (min-width: 640px) 40vw, 50vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                      style={{ objectPosition: f.posicao }}
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-tinta/85 via-transparent to-transparent" />
                    <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4 text-white">
                      <span className="font-display text-[20px] font-extrabold leading-none sm:text-[24px]">
                        {u.cidade}
                      </span>
                      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-navy transition-transform duration-300 group-hover:translate-x-1">
                        <IconeSeta className="size-5" />
                      </span>
                    </span>
                  </WhatsAppAction>
                </motion.div>
              </Camada>
            );
          })}

          {/* Selo vermelho: fica na frente, entre as duas fotos. */}
          <Camada x={x} y={y} profundidade={1.5} className="absolute -left-2 -top-3 sm:-left-4 sm:-top-4">
            <motion.p
              initial={{ opacity: 0, scale: 0.4, rotate: -30 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 140, damping: 12, delay: 1.2 }}
              className="flutuar grid size-[92px] place-items-center rounded-full bg-vermelho p-2 text-center font-display text-[14px] font-extrabold leading-tight text-white selo-anel sm:size-[104px] sm:text-[15px]"
            >
              Qualidade e Rapidez
            </motion.p>
          </Camada>

          {/* Cartões de informação flutuando, cada um numa profundidade. */}
          <Camada x={x} y={y} profundidade={1.25} className="absolute -left-1 bottom-[2%] sm:left-[2%]">
            <motion.p
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, ease: SUAVE, delay: 1.35 }}
              className="flutuar rounded-2xl bg-white px-4 py-3 text-[14px] font-bold leading-tight text-tinta shadow-[0_24px_50px_-18px_rgb(0_0_0/0.7)] sm:text-[15px]"
              style={{ animationDelay: "-2s" }}
            >
              <span className="block text-[12px] font-semibold uppercase tracking-wide text-suave">Atendimento</span>
              {HORARIO_ATENDIMENTO}
            </motion.p>
          </Camada>
          <Camada x={x} y={y} profundidade={0.9} className="absolute right-0 top-0 sm:right-[4%]">
            <motion.p
              initial={{ opacity: 0, y: -24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: SUAVE, delay: 1.5 }}
              className="flutuar rounded-2xl border border-white/25 bg-navy/80 px-4 py-3 text-[14px] font-bold leading-tight text-white shadow-[0_24px_50px_-18px_rgb(0_0_0/0.7)] backdrop-blur-md sm:text-[15px]"
              style={{ animationDelay: "-4s" }}
            >
              <span className="block text-[12px] font-semibold uppercase tracking-wide text-azul-claro">Split e bi-split</span>
              {formatarFaixaBtu(FAIXA_VITRINE.min, FAIXA_VITRINE.max)}
            </motion.p>
          </Camada>
        </motion.div>
      </div>
    </section>
  );
}
