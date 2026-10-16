import Image from "next/image";

// O JPEG do mascote tem fundo preto: ele sempre aparece dentro deste selo redondo
// preto, com anel branco e contorno navy, para o preto parecer intencional.
// Quem usa define o posicionamento (relative ou absolute) via className.

export function SeloMascote({
  className = "",
  sizes,
  preload = false,
  alt = "Mascote da PortalFrio: técnico de boné azul com chave inglesa e caixa de ferramentas vermelha",
}: {
  className?: string;
  sizes: string;
  preload?: boolean;
  alt?: string;
}) {
  return (
    <div className={`aspect-square overflow-hidden rounded-full bg-black selo-anel ${className}`}>
      <Image
        src="/images/mascote.jpg"
        alt={alt}
        fill
        sizes={sizes}
        preload={preload}
        className="object-cover"
      />
    </div>
  );
}
