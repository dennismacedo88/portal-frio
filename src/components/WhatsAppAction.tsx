"use client";

import { getUnidade, type UnidadeId } from "@/config/unidades";
import { linkWhatsApp } from "@/lib/whatsapp";
import { montarMensagem, type MensagemSpec } from "@/lib/mensagens";
import { useUnidade } from "@/components/unidade/UnidadeProvider";

type Props = {
  mensagem: MensagemSpec;
  /** Fixa a unidade (ex.: bloco de Parnaíba). Sem ela, usa a escolhida ou abre o seletor. */
  unidade?: UnidadeId;
  className?: string;
  children: React.ReactNode;
  "aria-label"?: string;
};

export function WhatsAppAction({ mensagem, unidade, className, children, ...rest }: Props) {
  const { unidade: escolhida, escolher, abrirSeletor } = useUnidade();
  const alvo = unidade ?? escolhida;

  if (!alvo) {
    return (
      <button type="button" className={className} aria-label={rest["aria-label"]} onClick={() => abrirSeletor(mensagem)}>
        {children}
      </button>
    );
  }

  const u = getUnidade(alvo);
  const href = linkWhatsApp(u.whatsapp, montarMensagem(u.cidade, mensagem));
  if (!href) {
    return (
      <button type="button" disabled className={`${className ?? ""} cursor-not-allowed opacity-50`} aria-label={rest["aria-label"]}>
        {children}
      </button>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={rest["aria-label"]}
      onClick={() => {
        if (unidade) escolher(unidade);
      }}
    >
      {children}
    </a>
  );
}
