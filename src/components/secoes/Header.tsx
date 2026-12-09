"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { WhatsAppAction } from "@/components/WhatsAppAction";
import { IconeConversa, IconeFechar, IconeMenu } from "@/components/Icones";
import { LINKS } from "@/data/navegacao";
import { SeloMascote } from "@/components/SeloMascote";
import { SUAVE } from "@/components/motion/Movimento";

// Barra branca fixa. Logo só o selo (sem o nome ao lado): o nome aparece uma vez no rodapé.
export function Header() {
  const [aberto, setAberto] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-linha bg-white">
      <div className="conteudo flex h-16 items-center justify-between gap-3 sm:gap-6 lg:h-[76px]">
        <a href="#inicio" aria-label="PortalFrio Refrigeração — página inicial" className="shrink-0">
          <SeloMascote
            preload
            sizes="44px"
            className="relative w-10 shrink-0 transition-transform duration-300 hover:scale-105 sm:w-11"
          />
        </a>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-9 text-[16px] font-semibold text-texto">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="relative py-2 transition-colors hover:text-azul after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-azul after:transition-transform after:duration-300 hover:after:scale-x-100"
                >
                  {l.rotulo}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {/* Abaixo de 768px o WhatsApp vai para dentro do menu. */}
          <WhatsAppAction mensagem={{ tipo: "geral" }} className="btn btn-whats hidden h-11 shrink-0 px-5 md:inline-flex">
            <IconeConversa className="size-5" />
            Chamar no WhatsApp
          </WhatsAppAction>
          <button
            type="button"
            className="grid size-11 shrink-0 place-items-center rounded-full border border-linha text-tinta transition-colors hover:bg-gelo lg:hidden"
            aria-expanded={aberto}
            aria-controls="menu-celular"
            aria-label={aberto ? "Fechar menu" : "Abrir menu"}
            onClick={() => setAberto((v) => !v)}
          >
            {aberto ? <IconeFechar className="size-6" /> : <IconeMenu className="size-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {aberto && (
          <motion.nav
            id="menu-celular"
            aria-label="Principal no celular"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: SUAVE }}
            className="overflow-hidden border-t border-linha bg-white lg:hidden"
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
                  <a
                    href={l.href}
                    onClick={() => setAberto(false)}
                    className="block py-3 font-display text-[20px] font-bold text-tinta"
                  >
                    {l.rotulo}
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
