"use client";

import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { WhatsAppAction } from "@/components/WhatsAppAction";
import { IconeConversa, IconeFechar, IconeMenu } from "@/components/Icones";
import { LINKS } from "@/data/navegacao";
import { SeloMascote } from "@/components/SeloMascote";
import { SUAVE } from "@/components/motion/Movimento";

// Fixo sobre o hero escuro: transparente no topo, vira barra navy ao rolar.
export function Header() {
  const [aberto, setAberto] = useState(false);
  const [rolou, setRolou] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setRolou(y > 24));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 text-white transition-[background-color,box-shadow,backdrop-filter] duration-500 ${
        rolou || aberto ? "bg-navy/92 shadow-[0_12px_40px_-18px_rgb(2_10_27/0.8)] backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="conteudo flex h-16 items-center justify-between gap-3 sm:gap-6 lg:h-[76px]">
        <a href="#inicio" className="group flex shrink-0 items-center gap-4">
          <SeloMascote
            preload
            sizes="44px"
            alt="Mascote da PortalFrio Refrigeração"
            className="relative w-10 shrink-0 transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-105 sm:w-11"
          />
          <span className="flex flex-col whitespace-nowrap leading-none">
            <span className="font-display text-[20px] font-extrabold tracking-tight sm:text-[24px]">PortalFrio</span>
            <span className="acento mt-1 text-[17px] text-white/80">Refrigeração</span>
          </span>
        </a>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-9 text-[16px] font-semibold">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="relative py-2 text-white/85 transition-colors hover:text-white after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-azul-claro after:transition-transform after:duration-300 hover:after:scale-x-100"
                >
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
            className="grid size-11 shrink-0 place-items-center rounded-full border border-white/25 transition-colors hover:bg-white/10 lg:hidden"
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
            transition={{ duration: 0.45, ease: SUAVE }}
            className="overflow-hidden border-t border-white/15 lg:hidden"
          >
            <ul className="conteudo flex flex-col py-2">
              <li className="pb-2 pt-3 md:hidden" onClick={() => setAberto(false)}>
                <WhatsAppAction mensagem={{ tipo: "geral" }} className="btn btn-whats h-13 w-full text-[17px]">
                  <IconeConversa className="size-6" />
                  Chamar no WhatsApp
                </WhatsAppAction>
              </li>
              {LINKS.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 * i + 0.1, duration: 0.5, ease: SUAVE }}
                >
                  <a
                    href={l.href}
                    onClick={() => setAberto(false)}
                    className="block py-3 font-display text-[22px] font-bold"
                  >
                    {l.rotulo}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
