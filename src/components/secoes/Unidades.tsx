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
    <section id="unidades" aria-labelledby="unidades-titulo" className="bg-white pb-20 pt-24 md:pb-28 md:pt-32">
      <div className="conteudo">
        <Reveal>
          <h2 id="unidades-titulo" className="titulo-secao text-tinta">
            Duas cidades, <span className="acento text-azul">um</span> jeito de atender
          </h2>
          <p className="mt-5 text-lg text-texto">Fale com a unidade mais perto de você.</p>
        </Reveal>

        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {UNIDADES.map((u, i) => {
            const foto = FOTOS[u.id];
            return (
              <li key={u.id}>
                <Reveal delay={i * 0.12}>
                  <article className="group relative isolate flex min-h-[30rem] flex-col justify-end overflow-hidden rounded-[2rem] bg-navy p-6 text-white shadow-[0_40px_80px_-40px_rgb(5_29_74/0.7)] sm:p-9">
                    <Image
                      src={foto.src}
                      alt={foto.alt}
                      fill
                      sizes="(min-width: 768px) 600px, 100vw"
                      className="-z-10 object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                      style={{ objectPosition: foto.posicao }}
                    />
                    <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-tinta via-tinta/55 to-tinta/5" />
                    <h3 className="font-display text-[56px] font-black leading-none tracking-tight [font-stretch:116%] sm:text-[72px]">
                      {u.cidade}
                      <span className="acento ml-3 text-[28px] text-azul-claro">{u.uf}</span>
                    </h3>
                    <dl className="mt-6 grid gap-4 text-[16px] sm:grid-cols-2">
                      <div>
                        <dt className="font-semibold text-white/65">WhatsApp</dt>
                        <dd className="mt-1 text-[22px] font-bold tabular-nums">{formatarTelefone(u.whatsapp)}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-white/65">Horário</dt>
                        <dd className="mt-1 text-[18px] font-semibold">{HORARIO_ATENDIMENTO}</dd>
                      </div>
                    </dl>
                    <WhatsAppAction
                      mensagem={{ tipo: "geral" }}
                      unidade={u.id}
                      className="btn btn-whats mt-8 h-14 w-full text-[17px] sm:w-auto sm:self-start sm:px-8"
                    >
                      <IconeConversa className="size-5" />
                      Chamar {u.cidade} no WhatsApp
                    </WhatsAppAction>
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
