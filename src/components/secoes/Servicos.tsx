import { SERVICOS } from "@/data/servicos";
import { WhatsAppAction } from "@/components/WhatsAppAction";
import { IconeSeta } from "@/components/Icones";
import { IlustracaoServico } from "./IlustracaoServico";

export function Servicos() {
  return (
    <section id="servicos" aria-labelledby="servicos-titulo" className="border-t border-linha py-16 md:py-20">
      <div className="conteudo">
        <h2 id="servicos-titulo" className="titulo-secao">
          Serviços
        </h2>
        <p className="mt-3 max-w-[40rem] text-lg text-texto">Escolha o serviço e peça direto pelo WhatsApp.</p>

        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICOS.map((s) => (
            <li key={s.id} className="flex flex-col rounded-xl border border-linha bg-white p-6">
              <IlustracaoServico id={s.id} className="h-[72px] w-[120px]" />
              <h3 className="mt-5 font-display text-[22px] font-extrabold leading-tight text-tinta">{s.nome}</h3>
              <p className="mt-2 flex-1 text-[16px] text-texto">{s.descricao}</p>
              <WhatsAppAction
                mensagem={{ tipo: "servico", pedido: s.pedido }}
                className="mt-6 inline-flex items-center gap-2 self-start text-[16px] font-bold text-azul underline-offset-4 hover:underline"
              >
                Pedir pelo WhatsApp
                <IconeSeta className="size-5" />
              </WhatsAppAction>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
