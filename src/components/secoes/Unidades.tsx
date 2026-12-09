"use client";

import Image from "next/image";
import { HORARIO_ATENDIMENTO, UNIDADES, type UnidadeId } from "@/config/unidades";
import { formatarTelefone } from "@/lib/whatsapp";
import { WhatsAppAction } from "@/components/WhatsAppAction";
import { IconeConversa } from "@/components/Icones";
import { Reveal } from "@/components/motion/Movimento";

const FOTOS: Record<UnidadeId, { src: string; alt: string; posicao: string }> = {
  parnaiba: {
    src: "/images/cidades/parnaiba-porto-das-barcas.jpg",
    alt: "Porto das Barcas, em Parnaíba, Piauí",
    posicao: "55% 50%",
  },
  teresina: {
    src: "/images/cidades/teresina-ponte-estaiada.jpg",
    alt: "Ponte Estaiada, em Teresina, Piauí",
    posicao: "25% 50%",
  },
};

export function Unidades() {
  return (
    <section id="unidades" aria-labelledby="unidades-titulo" className="bg-white py-20 md:py-28">
      <div className="conteudo">
        <Reveal>
          <h2 id="unidades-titulo" className="titulo-secao text-tinta">
            Duas cidades, <span className="text-azul">um</span> jeito de atender
          </h2>
          <p className="mt-5 text-lg text-texto">Fale com a unidade mais perto de você.</p>
        </Reveal>

        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {UNIDADES.map((u, i) => {
            const foto = FOTOS[u.id];
            return (
              <li key={u.id}>
                <Reveal delay={i * 0.1}>
                  <article className="overflow-hidden rounded-[1.75rem] border border-gelo-borda bg-white">
                    <div className="relative aspect-[16/9]">
                      <Image
                        src={foto.src}
                        alt={foto.alt}
                        fill
                        sizes="(min-width: 768px) 600px, 100vw"
                        className="object-cover"
                        style={{ objectPosition: foto.posicao }}
                      />
                    </div>
                    <div className="p-6 sm:p-8">
                      <h3 className="font-display text-[32px] font-extrabold leading-none tracking-tight text-tinta [font-stretch:112%] sm:text-[40px]">
                        {u.cidade} <span className="text-azul">{u.uf}</span>
                      </h3>
                      <dl className="mt-6 grid gap-4 text-[16px] sm:grid-cols-2">
                        <div>
                          <dt className="font-semibold text-suave">WhatsApp</dt>
                          <dd className="mt-1 whitespace-nowrap text-[20px] font-bold tabular-nums text-tinta">
                            {formatarTelefone(u.whatsapp)}
                          </dd>
                        </div>
                        <div>
                          <dt className="font-semibold text-suave">Horário</dt>
                          <dd className="mt-1 text-[16px] font-semibold text-tinta">{HORARIO_ATENDIMENTO}</dd>
                        </div>
                      </dl>
                      <WhatsAppAction
                        mensagem={{ tipo: "geral" }}
                        unidade={u.id}
                        className="btn btn-whats mt-7 h-14 w-full text-[17px] sm:w-auto sm:px-8"
                      >
                        <IconeConversa className="size-5" />
                        Chamar {u.cidade} no WhatsApp
                      </WhatsAppAction>
                    </div>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
