import { HORARIO_ATENDIMENTO, UNIDADES } from "@/config/unidades";
import { SERVICOS } from "@/data/servicos";
import { formatarTelefone } from "@/lib/whatsapp";
import { WhatsAppAction } from "@/components/WhatsAppAction";
import { SeloMascote } from "@/components/SeloMascote";
import { LINKS } from "@/data/navegacao";

export function Rodape() {
  const tituloColuna = "font-display text-[18px] font-extrabold text-white";

  return (
    <footer className="grao relative isolate -mt-10 overflow-hidden rounded-t-[2.25rem] bg-navy pb-28 pt-24 text-[16px] text-white/85 md:-mt-16 md:rounded-t-[4rem] md:pt-32">
      {/* pb-28: espaço para o botão flutuante não cobrir a última linha em nenhuma largura. */}
      <div className="conteudo grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="flex items-start gap-4">
          <SeloMascote sizes="80px" className="relative w-20 shrink-0" />
          <div>
            <p className="font-display text-[26px] font-extrabold leading-none text-white">PortalFrio</p>
            <p className="mt-1 text-[16px]">Refrigeração</p>
            <p className="acento mt-3 text-[22px] text-azul-claro">Qualidade e Rapidez</p>
          </div>
        </div>

        <div>
          <h2 className={tituloColuna}>Unidades</h2>
          <ul className="mt-4 grid gap-4">
            {UNIDADES.map((u) => (
              <li key={u.id}>
                <p className="font-semibold text-white">
                  {u.cidade} - {u.uf}
                </p>
                <WhatsAppAction
                  mensagem={{ tipo: "geral" }}
                  unidade={u.id}
                  className="mt-1 tabular-nums underline-offset-4 hover:text-white hover:underline"
                >
                  {formatarTelefone(u.whatsapp)}
                </WhatsAppAction>
                <p className="mt-1">{HORARIO_ATENDIMENTO}</p>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className={tituloColuna}>Serviços</h2>
          <ul className="mt-4 grid gap-2">
            {SERVICOS.map((s) => (
              <li key={s.id}>{s.nome}</li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className={tituloColuna}>Links</h2>
          <ul className="mt-4 grid gap-2">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="underline-offset-4 hover:text-white hover:underline">
                  {l.rotulo}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="conteudo mt-12">
        <p
          aria-hidden="true"
          className="texto-contorno mb-6 select-none whitespace-nowrap text-center font-display text-[17vw] font-black leading-[0.85] tracking-tighter [font-stretch:120%]"
        >
          PortalFrio
        </p>
        <p className="border-t border-white/15 pt-6 text-[15px] text-white/75">
          PortalFrio Refrigeração · {UNIDADES.map((u) => u.cidade).join(" e ")}, PI
        </p>
      </div>
    </footer>
  );
}
