import type { Metadata } from "next";
import { Archivo, Figtree, Instrument_Serif } from "next/font/google";
import { Movimento } from "@/components/motion/Movimento";
import { UnidadeProvider } from "@/components/unidade/UnidadeProvider";
import { DESCRICAO, IMAGEM_OG, NOME_MARCA, SITE_URL, TITULO } from "@/config/site";
import "./globals.css";

// Archivo com eixo de largura (wdth): títulos expandidos têm presença editorial.
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

// Serifa itálica só para o acento de uma palavra por título.
const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITULO,
  description: DESCRICAO,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: NOME_MARCA,
    title: TITULO,
    description: DESCRICAO,
    images: [IMAGEM_OG],
  },
  twitter: {
    card: "summary_large_image",
    title: TITULO,
    description: DESCRICAO,
    images: [IMAGEM_OG.url],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${archivo.variable} ${figtree.variable} ${instrument.variable} antialiased`}>
      <body className="bg-white font-sans text-[16px] leading-relaxed md:text-[17px]">
        <Movimento>
          <UnidadeProvider>{children}</UnidadeProvider>
        </Movimento>
      </body>
    </html>
  );
}
