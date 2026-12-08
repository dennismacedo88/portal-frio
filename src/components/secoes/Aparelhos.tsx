"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "motion/react";
import { FAIXA_VITRINE, PRODUTOS, type Produto } from "@/data/produtos";
import { formatarFaixaBtu } from "@/lib/btu";
import { WhatsAppAction } from "@/components/WhatsAppAction";
import { UnidadeChip } from "@/components/unidade/UnidadeChip";
import { IconeChevron, IconeSeta } from "@/components/Icones";
import { Reveal, SUAVE } from "@/components/motion/Movimento";

/** Cartão que inclina para o lado do mouse e acende um brilho onde o ponteiro está. */
function CartaoAparelho({ p, indice }: { p: Produto; indice: number }) {
  const rx = useSpring(useMotionValue(0), { stiffness: 160, damping: 18 });
  const ry = useSpring(useMotionValue(0), { stiffness: 160, damping: 18 });
  const bx = useMotionValue(50);
  const by = useMotionValue(30);
  const brilho = useMotionTemplate`radial-gradient(260px circle at ${bx}% ${by}%, rgb(255 255 255 / 0.9), transparent 70%)`;

  return (
    <motion.article
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, ease: SUAVE, delay: Math.min(indice, 3) * 0.08 }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        ry.set((px - 0.5) * 10);
        rx.set((0.5 - py) * 10);
        bx.set(px * 100);
        by.set(py * 100);
      }}
      onPointerLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
      className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white shadow-[0_30px_60px_-34px_rgb(5_29_74/0.55)] ring-1 ring-gelo-borda transition-shadow duration-500 hover:shadow-[0_50px_80px_-34px_rgb(1_93_192/0.55)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-b from-white to-gelo">
        <motion.div
          aria-hidden="true"
          style={{ background: brilho }}
          className="pointer-events-none absolute inset-0 z-10 opacity-0 mix-blend-soft-light transition-opacity duration-300 group-hover:opacity-100"
        />
        <Image
          src={p.imagem}
          alt={p.alt}
          fill
          sizes="(min-width: 1024px) 290px, (min-width: 640px) 45vw, 85vw"
          className="object-contain p-2 transition-transform duration-700 ease-out group-hover:-translate-y-1 group-hover:scale-[1.07]"
        />
        <span className="absolute left-4 top-4 font-display text-[14px] font-bold tabular-nums text-suave">
          {String(indice + 1).padStart(2, "0")}
        </span>
        {p.etiqueta && (
          <span className="absolute right-3 top-3 rounded-full bg-vermelho px-3 py-1 text-[13px] font-bold text-white">
            {p.etiqueta}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-[28px] font-extrabold leading-none tracking-tight text-tinta [font-stretch:112%]">
          {p.marca}
        </h3>
        <ul className="mt-4 flex flex-wrap gap-2 text-[14px] font-semibold text-navy">
          <li className="rounded-full bg-gelo px-3 py-1.5">{p.tipo}</li>
          <li className="rounded-full bg-gelo px-3 py-1.5">{formatarFaixaBtu(p.btuMin, p.btuMax)}</li>
        </ul>
        <div className="mt-auto pt-7">
          <WhatsAppAction
            mensagem={{ tipo: "produto", marca: p.marca, btuMin: p.btuMin, btuMax: p.btuMax }}
            aria-label={`Ver mais sobre ${p.marca}`}
            className="group/ver flex h-12 w-full items-center justify-between rounded-full border-2 border-azul px-5 text-[16px] font-bold text-azul transition-colors duration-300 group-hover:bg-azul group-hover:text-white after:absolute after:inset-0 after:content-['']"
          >
            Ver mais
            <IconeSeta className="size-5 transition-transform duration-300 group-hover:translate-x-1" />
          </WhatsAppAction>
        </div>
      </div>
    </motion.article>
  );
}

export function Aparelhos() {
  const trilho = useRef<HTMLUListElement>(null);

  function rolar(sentido: 1 | -1) {
    const el = trilho.current;
    if (!el) return;
    el.scrollBy({ left: sentido * el.clientWidth * 0.9, behavior: "smooth" });
  }

  return (
    <section
      id="aparelhos"
      aria-labelledby="aparelhos-titulo"
      className="relative overflow-hidden bg-gradient-to-b from-gelo via-white to-gelo py-20 md:py-28"
    >
      <div className="conteudo">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <Reveal className="max-w-[46rem]">
            <h2 id="aparelhos-titulo" className="titulo-secao text-tinta">
              Aparelhos para cada <span className="acento text-azul">ambiente</span>
            </h2>
            <p className="mt-5 max-w-[38rem] text-lg text-texto">
              Split e bi-split de {formatarFaixaBtu(FAIXA_VITRINE.min, FAIXA_VITRINE.max)}. Toque em “Ver mais”, escolha a
              unidade e receba as opções pelo WhatsApp.
            </p>
          </Reveal>
          <div className="flex flex-wrap items-center gap-3">
            <UnidadeChip />
            <div className="flex gap-2">
              <button type="button" onClick={() => rolar(-1)} aria-label="Aparelhos anteriores" className="btn-seta">
                <IconeChevron direcao="esquerda" className="size-6" />
              </button>
              <button type="button" onClick={() => rolar(1)} aria-label="Próximos aparelhos" className="btn-seta">
                <IconeChevron direcao="direita" className="size-6" />
              </button>
            </div>
          </div>
        </div>

        <ul
          ref={trilho}
          aria-label="Aparelhos disponíveis"
          className="-mx-4 mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-4 pb-10 pt-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {PRODUTOS.map((p, i) => (
            <li
              key={p.id}
              className="shrink-0 basis-[82%] snap-start sm:basis-[calc((100%-1.5rem)/2)] lg:basis-[calc((100%-4.5rem)/4)]"
            >
              <CartaoAparelho p={p} indice={i} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
