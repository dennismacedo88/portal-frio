"use client";

import Image from "next/image";
import { useRef } from "react";
import { FAIXA_VITRINE, PRODUTOS } from "@/data/produtos";
import { formatarFaixaBtu } from "@/lib/btu";
import { WhatsAppAction } from "@/components/WhatsAppAction";
import { UnidadeChip } from "@/components/unidade/UnidadeChip";
import { IconeChevron } from "@/components/Icones";

export function Aparelhos() {
  const trilho = useRef<HTMLUListElement>(null);

  function rolar(sentido: 1 | -1) {
    const el = trilho.current;
    if (!el) return;
    el.scrollBy({ left: sentido * el.clientWidth * 0.9, behavior: "smooth" });
  }

  return (
    <section id="aparelhos" aria-labelledby="aparelhos-titulo" className="border-t border-linha py-16 md:py-20">
      <div className="conteudo">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[44rem]">
            <h2 id="aparelhos-titulo" className="titulo-secao">
              Aparelhos
            </h2>
            <p className="mt-3 text-lg text-texto">
              Split e bi-split de {formatarFaixaBtu(FAIXA_VITRINE.min, FAIXA_VITRINE.max)}. Toque em “Ver mais”, escolha a
              unidade e receba as opções pelo WhatsApp.
            </p>
          </div>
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
          className="-mx-1 mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-1 pb-4"
        >
          {PRODUTOS.map((p) => (
            <li
              key={p.id}
              className="shrink-0 basis-[85%] snap-start sm:basis-[calc((100%-1.5rem)/2)] lg:basis-[calc((100%-4.5rem)/4)]"
            >
              <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-linha bg-white transition-colors hover:border-azul">
                <div className="relative aspect-[4/3] border-b border-linha bg-white">
                  <Image
                    src={p.imagem}
                    alt={p.alt}
                    fill
                    sizes="(min-width: 1024px) 270px, (min-width: 640px) 45vw, 85vw"
                    className="object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  {p.etiqueta && (
                    <span className="absolute left-3 top-3 rounded-md border border-vermelho bg-white px-2 py-1 text-[14px] font-bold text-vermelho">
                      {p.etiqueta}
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-[24px] font-extrabold leading-tight text-tinta">{p.marca}</h3>
                  <ul className="mt-3 flex flex-col items-start gap-2 text-[14px] font-semibold text-tinta">
                    <li className="rounded-md bg-gelo px-2.5 py-1">{p.tipo}</li>
                    <li className="rounded-md bg-gelo px-2.5 py-1">{formatarFaixaBtu(p.btuMin, p.btuMax)}</li>
                  </ul>
                  <div className="mt-auto pt-6">
                    <WhatsAppAction
                      mensagem={{ tipo: "produto", marca: p.marca, btuMin: p.btuMin, btuMax: p.btuMax }}
                      aria-label={`Ver mais sobre ${p.marca}`}
                      className="btn btn-contorno h-12 w-full after:absolute after:inset-0 after:content-['']"
                    >
                      Ver mais
                    </WhatsAppAction>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
