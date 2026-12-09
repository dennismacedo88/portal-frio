"use client";

import { createContext, useCallback, useContext, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { UNIDADES, isUnidadeId, type UnidadeId } from "@/config/unidades";
import { formatarTelefone, linkWhatsApp } from "@/lib/whatsapp";
import { montarMensagem, type MensagemSpec } from "@/lib/mensagens";
import { IconeFechar, IconeSeta } from "@/components/Icones";

// ---- unidade escolhida (localStorage com try/catch) ----
const CHAVE = "portal-frio:unidade";
const EVENTO = "portal-frio:unidade";

function lerUnidade(): UnidadeId | null {
  try {
    const valor = window.localStorage.getItem(CHAVE);
    return isUnidadeId(valor) ? valor : null;
  } catch {
    return null;
  }
}

function gravarUnidade(id: UnidadeId | null) {
  try {
    if (id) window.localStorage.setItem(CHAVE, id);
    else window.localStorage.removeItem(CHAVE);
  } catch {
    // Sem storage (aba anônima, bloqueio): segue sem lembrar.
  }
  window.dispatchEvent(new Event(EVENTO));
}

function assinar(aviso: () => void) {
  window.addEventListener(EVENTO, aviso);
  window.addEventListener("storage", aviso);
  return () => {
    window.removeEventListener(EVENTO, aviso);
    window.removeEventListener("storage", aviso);
  };
}

// ---- contexto ----
type ContextoUnidade = {
  unidade: UnidadeId | null;
  escolher: (id: UnidadeId | null) => void;
  /** Abre o seletor. Com mensagem: as opções levam ao WhatsApp. Sem: só troca a unidade. */
  abrirSeletor: (mensagem: MensagemSpec | null) => void;
};

const Contexto = createContext<ContextoUnidade | null>(null);

export function useUnidade(): ContextoUnidade {
  const ctx = useContext(Contexto);
  if (!ctx) throw new Error("useUnidade precisa estar dentro de <UnidadeProvider>");
  return ctx;
}

export function UnidadeProvider({ children }: { children: React.ReactNode }) {
  const unidade = useSyncExternalStore(assinar, lerUnidade, () => null);
  const [mensagem, setMensagem] = useState<MensagemSpec | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const gatilhoRef = useRef<HTMLElement | null>(null);

  const escolher = useCallback((id: UnidadeId | null) => gravarUnidade(id), []);
  // showModal() já prende o foco no modal (o resto da página fica inerte) e ESC fecha.
  // A devolução do foco é feita aqui explicitamente, para não depender do navegador.
  const abrirSeletor = useCallback((spec: MensagemSpec | null) => {
    gatilhoRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setMensagem(spec);
    dialogRef.current?.showModal();
  }, []);
  const fechar = () => dialogRef.current?.close();
  const aoFechar = () => {
    const gatilho = gatilhoRef.current;
    gatilhoRef.current = null;
    if (gatilho?.isConnected) gatilho.focus();
  };
  // O Chrome deixa o Tab sair do modal para a barra do navegador; aqui o foco dá a volta dentro dele.
  const prenderFoco = (e: React.KeyboardEvent<HTMLDialogElement>) => {
    if (e.key !== "Tab") return;
    const focaveis = [...e.currentTarget.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")];
    if (focaveis.length === 0) return;
    const primeiro = focaveis[0];
    const ultimo = focaveis[focaveis.length - 1];
    if (e.shiftKey && document.activeElement === primeiro) {
      e.preventDefault();
      ultimo.focus();
    } else if (!e.shiftKey && document.activeElement === ultimo) {
      e.preventDefault();
      primeiro.focus();
    }
  };

  const valor = useMemo(() => ({ unidade, escolher, abrirSeletor }), [unidade, escolher, abrirSeletor]);

  return (
    <Contexto.Provider value={valor}>
      {children}
      <dialog
        ref={dialogRef}
        aria-labelledby="seletor-titulo"
        onClose={aoFechar}
        onKeyDown={prenderFoco}
        onClick={(e) => {
          if (e.target === e.currentTarget) fechar();
        }}
        className="m-auto w-[min(92vw,480px)] max-w-none rounded-[2rem] bg-white p-0 text-tinta shadow-[0_60px_120px_-30px_rgb(2_10_27/0.8)] max-sm:mb-0 max-sm:w-full max-sm:rounded-b-none"
      >
        <div className="flex flex-col gap-6 p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 id="seletor-titulo" className="font-display text-2xl font-extrabold sm:text-[28px]">
                De onde você é?
              </h2>
              <p className="mt-2 text-[17px] text-texto">Escolha a unidade mais perto de você.</p>
            </div>
            <button
              type="button"
              onClick={fechar}
              aria-label="Fechar"
              className="grid size-11 shrink-0 place-items-center rounded-lg border border-linha text-tinta hover:border-azul"
            >
              <IconeFechar className="size-5" />
            </button>
          </div>

          <ul className="grid gap-3">
            {UNIDADES.map((u) => {
              const conteudo = (
                <>
                  <span className="flex flex-col text-left">
                    <span className="font-display text-2xl font-extrabold">{u.cidade}</span>
                    <span className="text-[16px] text-texto">WhatsApp {formatarTelefone(u.whatsapp)}</span>
                  </span>
                  <IconeSeta className="size-6 shrink-0 text-azul transition-transform duration-300 group-hover:translate-x-1" />
                </>
              );
              const classe =
                "group flex w-full items-center justify-between gap-4 rounded-2xl border-2 border-linha p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-azul hover:bg-gelo hover:shadow-[0_18px_30px_-20px_rgb(1_93_192/0.6)]";
              if (!mensagem) {
                return (
                  <li key={u.id}>
                    <button
                      type="button"
                      className={classe}
                      onClick={() => {
                        escolher(u.id);
                        fechar();
                      }}
                    >
                      {conteudo}
                    </button>
                  </li>
                );
              }
              const href = linkWhatsApp(u.whatsapp, montarMensagem(u.cidade, mensagem));
              return (
                <li key={u.id}>
                  {href ? (
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={classe}
                      onClick={() => {
                        escolher(u.id);
                        fechar();
                      }}
                    >
                      {conteudo}
                    </a>
                  ) : (
                    <button type="button" disabled className={`${classe} cursor-not-allowed opacity-50`}>
                      {conteudo}
                    </button>
                  )}
                </li>
              );
            })}
          </ul>

          <p className="text-[15px] text-suave">A gente lembra sua escolha. Dá para trocar quando quiser.</p>
        </div>
      </dialog>
    </Contexto.Provider>
  );
}
