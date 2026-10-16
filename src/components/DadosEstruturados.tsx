import { HORARIO_SCHEMA, UNIDADES } from "@/config/unidades";
import { IMAGEM_OG, NOME_MARCA, SITE_URL } from "@/config/site";
import { SERVICOS } from "@/data/servicos";
import { formatarTelefoneInternacional } from "@/lib/whatsapp";

// LocalBusiness das duas unidades. SEM endereço (decisão do dono): só cidade/estado,
// telefone e horário. Tudo vem das configs, nada digitado aqui.
export function DadosEstruturados() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": UNIDADES.map((u) => ({
      "@type": "LocalBusiness",
      "@id": `${SITE_URL}/#${u.id}`,
      name: NOME_MARCA,
      url: SITE_URL,
      image: `${SITE_URL}${IMAGEM_OG.url}`,
      telephone: formatarTelefoneInternacional(u.whatsapp),
      openingHours: HORARIO_SCHEMA,
      areaServed: {
        "@type": "City",
        name: u.cidade,
        containedInPlace: { "@type": "State", name: "Piauí" },
      },
      knowsAbout: SERVICOS.map((s) => s.nome),
      slogan: "Qualidade e Rapidez",
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
    />
  );
}
