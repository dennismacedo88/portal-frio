// Dados do site para SEO. A URL vem de NEXT_PUBLIC_SITE_URL (configurar na Vercel).
// Sem ela: usa a URL de produção que a Vercel injeta no build; em último caso, localhost.

function urlDoSite(): string {
  const configurada = process.env.NEXT_PUBLIC_SITE_URL;
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const url = configurada || (vercel ? `https://${vercel}` : "http://localhost:3000");
  return url.replace(/\/+$/, "");
}

export const SITE_URL = urlDoSite();

export const NOME_MARCA = "PortalFrio Refrigeração";

export const TITULO = `${NOME_MARCA} | Ar-condicionado em Parnaíba e Teresina`;

export const DESCRICAO =
  "PortalFrio Refrigeração: instalação, manutenção, limpeza e PMOC de ar-condicionado em Parnaíba e Teresina (PI). Aparelhos split e bi-split. Fale pelo WhatsApp.";

export const IMAGEM_OG = {
  url: "/images/og-portalfrio.jpg",
  width: 1200,
  height: 630,
  alt: "Porto das Barcas, em Parnaíba, Piauí",
};
