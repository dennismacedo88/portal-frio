"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion } from "motion/react";
import { FAIXA_VITRINE, PRODUTOS, type Produto } from "@/data/produtos";
import { formatarFaixaBtu } from "@/lib/btu";
import { WhatsAppAction } from "@/components/WhatsAppAction";
import { UnidadeChip } from "@/components/unidade/UnidadeChip";
import { IconeChevron, IconeSeta } from "@/components/Icones";
import { Reveal, SUAVE } from "@/components/motion/Movimento";

function CartaoAparelho({ p, indice }: { p: Produto; indice: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: SUAVE, delay: Math.min(indice, 3) * 0.06 }}
      className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white ring-1 ring-gelo-borda transition-shadow duration-300 hover:shadow-[0_20px_40px_-24px_rgb(5_29_74/0.35)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-gelo">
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
          <span className="absolute right-3 top-3 rounded-full bg-azul px-3 py-1 text-[13px] font-bold text-white">
            {p.etiqueta}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-[28px] font-extrabold leading-none tracking-tight text-tinta [font-stretch:112%]">
          {p.marca}
        </h3>
        <ul className="mt-4 flex flex-wrap gap-2 text-[14px] font-semibold text-tinta">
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
      className="relative bg-white py-20 md:py-28"
    >
      <div className="conteudo">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <Reveal className="max-w-[46rem]">
            <h2 id="aparelhos-titulo" className="titulo-secao text-tinta">
              Aparelhos para cada <span className="text-azul">ambiente</span>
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
