import { DadosEstruturados } from "@/components/DadosEstruturados";
import { Header } from "@/components/secoes/Header";
import { Hero } from "@/components/secoes/Hero";
import { Servicos } from "@/components/secoes/Servicos";
import { Aparelhos } from "@/components/secoes/Aparelhos";
import { Marcas } from "@/components/secoes/Marcas";
import { Calculadora } from "@/components/secoes/Calculadora";
import { Unidades } from "@/components/secoes/Unidades";
import { Rodape } from "@/components/secoes/Rodape";
import { WidgetFlutuante } from "@/components/secoes/WidgetFlutuante";

export default function Home() {
  return (
    <>
      <DadosEstruturados />
      <Header />
      <main>
        <Hero />
        <Servicos />
        <Aparelhos />
        <Marcas />
        <Calculadora />
        <Unidades />
      </main>
      <Rodape />
      <WidgetFlutuante />
    </>
  );
}
