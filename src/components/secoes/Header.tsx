"use client";

import { useState } from "react";
import { WhatsAppAction } from "@/components/WhatsAppAction";
import { IconeConversa, IconeFechar, IconeMenu } from "@/components/Icones";
import { LINKS } from "@/data/navegacao";
import { SeloMascote } from "@/components/SeloMascote";

export function Header() {
  const [aberto, setAberto] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-navy text-white">
      <div className="conteudo flex h-16 items-center justify-between gap-3 sm:gap-6 lg:h-[72px]">
        <a href="#inicio" className="flex shrink-0 items-center gap-4">
          <SeloMascote
            preload
            sizes="44px"
            alt="Mascote da PortalFrio Refrigeração"
            className="relative w-10 shrink-0 sm:w-11"
          />
          <span className="flex flex-col whitespace-nowrap leading-none">
            <span className="font-display text-[20px] font-extrabold tracking-tight sm:text-[24px]">PortalFrio</span>
            <span className="mt-1 text-[14px] text-white/80">Refrigeração</span>
          </span>
        </a>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-8 text-[16px] font-semibold">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-white/90 underline-offset-8 hover:text-white hover:underline">
                  {l.rotulo}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {/* Abaixo de 768px o WhatsApp vai para dentro do menu, para não cobrir o nome. */}
          <WhatsAppAction mensagem={{ tipo: "geral" }} className="btn btn-whats hidden h-11 shrink-0 px-5 md:inline-flex">
            <IconeConversa className="size-5" />
            Chamar no WhatsApp
          </WhatsAppAction>
          <button
            type="button"
            className="grid size-11 shrink-0 place-items-center rounded-lg border border-white/25 lg:hidden"
            aria-expanded={aberto}
            aria-controls="menu-celular"
            aria-label={aberto ? "Fechar menu" : "Abrir menu"}
            onClick={() => setAberto((v) => !v)}
          >
            {aberto ? <IconeFechar className="size-6" /> : <IconeMenu className="size-6" />}
          </button>
        </div>
      </div>

      <nav
        id="menu-celular"
        aria-label="Principal no celular"
        hidden={!aberto}
        className="border-t border-white/15 lg:hidden"
      >
        <ul className="conteudo flex flex-col py-2">
          <li className="pb-2 pt-3 md:hidden" onClick={() => setAberto(false)}>
            <WhatsAppAction mensagem={{ tipo: "geral" }} className="btn btn-whats h-13 w-full text-[17px]">
              <IconeConversa className="size-6" />
              Chamar no WhatsApp
            </WhatsAppAction>
          </li>
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setAberto(false)} className="block py-3 text-[18px] font-semibold">
                {l.rotulo}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
