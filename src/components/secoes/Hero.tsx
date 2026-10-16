import Image from "next/image";
import { WhatsAppAction } from "@/components/WhatsAppAction";
import { IconeCheck, IconeConversa, IconeSeta } from "@/components/Icones";
import { UNIDADES, getUnidade, type UnidadeId } from "@/config/unidades";

// Fotos das cidades (cópias otimizadas em public/images/cidades).
// posicao: enquadramento do object-cover para não cortar o monumento.
const FOTOS_CIDADES: readonly { unidade: UnidadeId; src: string; alt: string; posicao: string }[] = [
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

  return (
    <section id="inicio" aria-labelledby="hero-titulo">
      <div className="conteudo grid items-center gap-12 pb-16 pt-10 md:pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pb-20 lg:pt-20">
        <div>
          <h1
            id="hero-titulo"
            className="max-w-[16ch] text-balance font-display text-[2rem] font-extrabold min-[360px]:text-[2.5rem] leading-[1.06] tracking-tight text-tinta sm:text-5xl lg:text-[3.5rem]"
          >
            Ar-condicionado instalado, limpo e gelando em {cidades}.
          </h1>
          <p className="mt-6 max-w-[34rem] text-lg text-texto md:text-xl">
            Instalação, manutenção, limpeza e PMOC. Chame a unidade mais perto de você pelo WhatsApp e combine o serviço.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <WhatsAppAction mensagem={{ tipo: "geral" }} className="btn btn-whats h-14 px-7 text-[18px]">
              <IconeConversa className="size-6" />
              Chamar no WhatsApp
            </WhatsAppAction>
            <a href="#aparelhos" className="btn btn-contorno h-14 px-7 text-[18px]">
              Ver aparelhos
            </a>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[16px] font-semibold text-texto">
            <li className="flex items-center gap-2">
              <IconeCheck className="size-5 text-azul" /> Unidades em {cidades}
            </li>
            <li className="flex items-center gap-2">
              <IconeCheck className="size-5 text-azul" /> Atendimento pelo WhatsApp
            </li>
          </ul>
        </div>

        <div className="relative grid w-full gap-4 sm:grid-cols-2 lg:max-w-[560px] lg:justify-self-end">
          {FOTOS_CIDADES.map((f, i) => {
            const u = getUnidade(f.unidade);
            return (
              <WhatsAppAction
                key={f.unidade}
                unidade={f.unidade}
                mensagem={{ tipo: "geral" }}
                aria-label={`${u.cidade}: chamar a unidade no WhatsApp`}
                className="group relative block aspect-[16/10] overflow-hidden rounded-xl bg-gelo sm:aspect-[4/3] lg:aspect-[4/5]"
              >
                <Image
                  src={f.src}
                  alt={f.alt}
                  fill
                  preload={i === 0}
                  sizes="(min-width: 1024px) 272px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  style={{ objectPosition: f.posicao }}
                />
                <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-tinta/75 px-4 py-3 text-white">
                  <span className="font-display text-[22px] font-extrabold leading-none">{u.cidade}</span>
                  <span className="flex items-center gap-1.5 text-[15px] font-semibold">
                    WhatsApp
                    <IconeSeta className="size-5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </span>
              </WhatsAppAction>
            );
          })}
          {/* Sempre dentro de uma foto (anel de 8px incluso). Celular/tablet: céu de Parnaíba.
              Desktop (recorte estreito): canto do skyline de Teresina, para não cobrir o casario nem a ponte. */}
          <p className="absolute left-3 top-3 grid size-[88px] lg:left-auto lg:right-3 place-items-center rounded-full bg-vermelho p-2 text-center font-display text-[14px] font-extrabold leading-tight text-white selo-anel">
            Qualidade e Rapidez
          </p>
        </div>
      </div>
    </section>
  );
}
