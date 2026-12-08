"use client";

import { useEffect, useRef, useState } from "react";
import { WhatsAppAction } from "@/components/WhatsAppAction";
import { IconeConversa } from "@/components/Icones";

// Botão redondo no canto, em todas as larguras. Some quando:
// - o hero está na tela (o hero já tem os próprios botões e as legendas das fotos);
// - ficaria por cima de algum link ou botão da página (volta quando o elemento sai de baixo).
// "Sumir" = transparente e sem clique, mas ainda alcançável pelo Tab: ao receber foco, reaparece.
// O texto "Em dúvida? Fale com um especialista" aparece no foco do teclado (todas as larguras)
// e ao passar o mouse (desktop). Nada depende de hover: no toque, o botão abre o WhatsApp direto.
const FOLGA = 8;

export function WidgetFlutuante() {
  const ref = useRef<HTMLElement>(null);
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("inicio");
    let heroNaTela = true;
    let quadro = 0;

    const atualizar = () => {
      quadro = 0;
      const botao = ref.current?.querySelector("a, button");
      if (!botao) return;
      const b = botao.getBoundingClientRect();
      const cobre = [...document.querySelectorAll("main a, main button, footer a, footer button")].some((el) => {
        const r = el.getBoundingClientRect();
        return (
          r.width > 0 &&
          r.left < b.right + FOLGA &&
          r.right > b.left - FOLGA &&
          r.top < b.bottom + FOLGA &&
          r.bottom > b.top - FOLGA
        );
      });
      setVisivel(!heroNaTela && !cobre);
    };
    const agendar = () => {
      if (!quadro) quadro = requestAnimationFrame(atualizar);
    };

    const observador = new IntersectionObserver(([entrada]) => {
      heroNaTela = entrada.isIntersecting;
      agendar();
    });
    if (hero) observador.observe(hero);
    window.addEventListener("scroll", agendar, { passive: true });
    window.addEventListener("resize", agendar);
    return () => {
      observador.disconnect();
      window.removeEventListener("scroll", agendar);
      window.removeEventListener("resize", agendar);
      cancelAnimationFrame(quadro);
    };
  }, []);

  return (
    <aside
      ref={ref}
      aria-label="Ajuda pelo WhatsApp"
      className={`group fixed bottom-4 right-4 z-30 flex items-center gap-3 transition-[opacity,transform] duration-500 sm:bottom-6 sm:right-6 ${
        visivel ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0 focus-within:pointer-events-auto focus-within:opacity-100"
      }`}
    >
      <p
        aria-hidden="true"
        className="pointer-events-none translate-x-3 rounded-full bg-white px-5 py-3 text-[15px] font-semibold leading-tight text-tinta opacity-0 shadow-[0_18px_40px_-14px_rgb(2_10_27/0.6)] transition-[opacity,transform] duration-300 group-has-[:focus-visible]:translate-x-0 group-has-[:focus-visible]:opacity-100 lg:group-hover:translate-x-0 lg:group-hover:opacity-100"
      >
        Em dúvida? Fale com um especialista
      </p>
      <WhatsAppAction
        mensagem={{ tipo: "geral" }}
        aria-label="Falar com um especialista no WhatsApp"
        className="pulsar relative isolate grid size-16 shrink-0 place-items-center rounded-full border-2 border-white bg-whats text-white shadow-[0_18px_40px_-10px_rgb(21_128_61/0.8)] transition-transform duration-300 hover:scale-110 hover:bg-whats-escuro"
      >
        <IconeConversa className="size-7" />
      </WhatsAppAction>
    </aside>
  );
}
