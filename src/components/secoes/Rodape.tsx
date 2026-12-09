import { HORARIO_ATENDIMENTO, UNIDADES } from "@/config/unidades";
import { SERVICOS } from "@/data/servicos";
import { formatarTelefone } from "@/lib/whatsapp";
import { WhatsAppAction } from "@/components/WhatsAppAction";
import { SeloMascote } from "@/components/SeloMascote";
import { LINKS } from "@/data/navegacao";

// Única aparição do nome completo na página (o header mostra só o selo).
export function Rodape() {
  const tituloColuna = "font-display text-[18px] font-extrabold text-white";

  return (
    <footer className="bg-navy pb-28 pt-20 text-[16px] text-white/80 md:pt-24">
      {/* pb-28: espaço para o botão flutuante não cobrir a última linha em nenhuma largura. */}
      <div className="conteudo grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="flex items-start gap-4">
          <SeloMascote sizes="64px" className="relative w-16 shrink-0" />
          <div>
            <p className="font-display text-[22px] font-extrabold leading-none text-white">PortalFrio</p>
            <p className="mt-1 text-[16px]">Refrigeração</p>
            <p className="mt-3 text-[16px] font-bold text-white">Qualidade e Rapidez</p>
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

      <div className="conteudo mt-12 border-t border-white/15 pt-6">
        <p className="text-[15px] text-white/65">{UNIDADES.map((u) => `${u.cidade}-${u.uf}`).join(" · ")}</p>
      </div>
    </footer>
  );
}
