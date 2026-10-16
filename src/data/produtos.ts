// Vitrine. Só dados confirmados: marca, tipo e faixa de BTUs. Sem preço, modelo ou garantia.
// A faixa é formatada na tela por formatarFaixaBtu (src/lib/btu.ts).

export type Produto = {
  id: string;
  marca: string;
  imagem: string;
  alt: string;
  tipo: "Split" | "Bi-split";
  btuMin: number;
  btuMax: number;
  etiqueta?: string;
};

export const PRODUTOS: readonly Produto[] = [
  {
    id: "hisense",
    marca: "Hisense",
    imagem: "/images/produtos/hisense.jpg",
    alt: "Ar-condicionado split Hisense: unidade interna, condensadora e controle remoto",
    tipo: "Split",
    btuMin: 9000,
    btuMax: 24000,
  },
  {
    id: "tcl",
    marca: "TCL",
    imagem: "/images/produtos/tcl.jpg",
    alt: "Ar-condicionado split TCL: unidade interna, condensadora e controle remoto",
    tipo: "Split",
    btuMin: 9000,
    btuMax: 24000,
  },
  {
    id: "electrolux",
    marca: "Electrolux",
    imagem: "/images/produtos/electrolux.jpg",
    alt: "Ar-condicionado split Electrolux: unidade interna e condensadora",
    tipo: "Split",
    btuMin: 9000,
    btuMax: 24000,
  },
  {
    id: "gree",
    marca: "Gree",
    imagem: "/images/produtos/gree.jpg",
    alt: "Ar-condicionado split Gree: unidade interna, condensadora e controle remoto",
    tipo: "Split",
    btuMin: 9000,
    btuMax: 24000,
  },
  {
    id: "lg",
    marca: "LG",
    imagem: "/images/produtos/lg.jpg",
    alt: "Ar-condicionado bi-split LG: duas unidades internas, condensadora e controle remoto",
    tipo: "Bi-split",
    btuMin: 9000,
    btuMax: 24000,
    etiqueta: "2 ambientes",
  },
];

export const MARCAS: readonly string[] = PRODUTOS.map((p) => p.marca);

export const FAIXA_VITRINE = {
  min: Math.min(...PRODUTOS.map((p) => p.btuMin)),
  max: Math.max(...PRODUTOS.map((p) => p.btuMax)),
};
