import { HORARIO_ATENDIMENTO, UNIDADES } from "@/config/unidades";
import { formatarTelefone } from "@/lib/whatsapp";
import { WhatsAppAction } from "@/components/WhatsAppAction";
import { IconeConversa } from "@/components/Icones";

export function Unidades() {
  return (
    <section id="unidades" aria-labelledby="unidades-titulo" className="border-t border-linha py-16 md:py-20">
      <div className="conteudo">
        <h2 id="unidades-titulo" className="titulo-secao">
          Unidades
        </h2>
        <p className="mt-3 text-lg text-texto">Fale com a mais perto de você.</p>

        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          {UNIDADES.map((u) => (
            <li key={u.id} className="flex flex-col rounded-2xl border-2 border-linha bg-white p-6 sm:p-8">
              <h3 className="font-display text-[32px] font-extrabold leading-none text-tinta">
                {u.cidade} <span className="text-[20px] text-suave">{u.uf}</span>
              </h3>
              <dl className="mt-6 grid gap-4 text-[16px]">
                <div>
                  <dt className="font-semibold text-suave">WhatsApp</dt>
                  <dd className="mt-1 text-[20px] font-bold tabular-nums text-tinta">{formatarTelefone(u.whatsapp)}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-suave">Horário</dt>
                  <dd className="mt-1 text-[18px] font-semibold text-tinta">{HORARIO_ATENDIMENTO}</dd>
                </div>
              </dl>
              <WhatsAppAction
                mensagem={{ tipo: "geral" }}
                unidade={u.id}
                className="btn btn-whats mt-8 h-13 w-full text-[17px] sm:w-auto sm:self-start sm:px-7"
              >
                <IconeConversa className="size-5" />
                Chamar {u.cidade} no WhatsApp
              </WhatsAppAction>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
