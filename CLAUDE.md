@AGENTS.md

# PortalFrio Refrigeração — Landing page

Vitrine + contato via WhatsApp. Sem preços, pagamento, login ou dados sensíveis.
Unidades em Parnaíba-PI e Teresina-PI.

## Stack (versões reais do package.json — conferir antes de usar qualquer API)
- Next.js 16.4.2 (App Router, `src/`, `cacheComponents: true` no next.config.ts) — ler `node_modules/next/dist/docs/` antes de usar APIs
- React 19.3.0, TypeScript 5.9, Tailwind CSS 4 (via `@tailwindcss/turbopack`), ESLint 9
- `motion` (Framer Motion) instalado e aprovado; importar de `motion/react` apenas em Client Components
- Mobile-first. Deploy na Vercel.

## Regras anti-erro (valem o projeto inteiro)
1. NUNCA inventar dados (endereços, horários, anos, nº de clientes, depoimentos, certificações, specs). Usar placeholder visível `[PREENCHER: descrição]` e listar pendências ao fim de cada etapa.
2. Faltou informação ou há ambiguidade: perguntar antes. Se assumir algo, escrever a suposição explicitamente.
3. Antes de usar API/biblioteca, conferir versão no package.json e a documentação atual.
4. Não instalar dependências sem aprovação. Mínimo necessário.
5. Ao final de CADA etapa: `npm run build`, `npm run lint`, `npx tsc --noEmit`. Mostrar resultado real. Nunca "deve funcionar".
6. Mudanças pequenas e focadas. Dizer quais arquivos foram criados/alterados.
7. Não baixar imagens nem inventar URLs. Usar SOMENTE `assets-originais/`.
8. Não modificar `assets-originais/`. Copiar para `public/` e otimizar as cópias.

## Dados confirmados
- Marca: **PortalFrio Refrigeração**. Lema: **"Qualidade e Rapidez"**.
  - Grafia obrigatória: "PortalFrio" JUNTO, sem espaço (como na logo), e "Refrigeração" com acento. Nunca "Portal Frio". Vale para tela, metadados, OG, dados estruturados e mensagens do WhatsApp ("Olá, PortalFrio Parnaíba!").
- WhatsApp (dígitos exatos, não alterar):
  - Parnaíba-PI: `5586995127296` → exibir `(86) 99512-7296`
  - Teresina-PI: `5586994240073` → exibir `(86) 99424-0073`
- Serviços: Instalação, Manutenção, Limpeza/higienização, PMOC.
- Parceira (Central Ar): **NÃO exibir** no site.
- Calculadora de BTUs: regra prática 600 BTU/m² (800 com sol da tarde) + 600 por pessoa extra + 600 por eletrônico; capacidades sugeridas 9.000/12.000/18.000/24.000 (constantes em `src/lib/calculadora.ts`).

## Decisões finais do dono (não perguntar de novo)
- Fotos das cidades (Porto das Barcas e Ponte Estaiada): ficam como estão.
- Faixa de BTUs: 9.000 a 24.000 em TODAS as marcas, inclusive LG bi-split.
- Calculadora de BTUs: fica como está (fórmula e capacidades acima).
- Botão flutuante redondo também no desktop: aprovado.
- Endereços: NÃO exibir no site (decisão do dono). Nem na tela, nem em config, nem em dados estruturados. Só cidade/UF (Parnaíba-PI, Teresina-PI) e telefone.
- Horário (confirmado, igual nas duas unidades): **"Seg a Sáb, das 8h às 18h"**. Fonte única: `HORARIO_ATENDIMENTO` em `src/config/unidades.ts`. Para dados estruturados: `HORARIO_SCHEMA` = `Mo-Sa 08:00-18:00` (openingHours, Monday–Saturday 08:00–18:00). Não escrever nada sobre domingo ou feriados.

## Direção visual vigente: "Clean" (substitui "Frio em camadas", por decisão do dono em 08/12/2026 — o visual anterior ficou poluído demais)
- Fundo branco em quase todas as seções (calculadora e vitrine de aparelhos podem usar `gelo`, cinza bem claro); navy (`#051D4A`) só no rodapé. Uma única cor de marca: azul `#015DC0`. Sem vermelho, sem gradientes decorativos, sem grão, sem malha de geada, sem palavra gigante em contorno, sem pontos flutuantes.
- Logo: só o selo do mascote, pequeno e discreto, no header (sem o nome ao lado) e uma vez no rodapé (selo + nome + "Qualidade e Rapidez"). O nome "PortalFrio Refrigeração" não se repete visualmente na página — só o selo no header, com `aria-label` para acessibilidade. (Metadados, OG, JSON-LD e mensagens do WhatsApp continuam usando o nome completo normalmente: não conta como repetição visual.)
- Hero simples: badge de cidades, H1, frase curta, dois botões (`btn-whats` + `btn-contorno`) e as duas fotos das cidades lado a lado, com entrada suave (fade + leve deslocamento) e parallax leve só na rolagem (sem parallax de mouse, sem cartões flutuantes, sem selo vermelho).
- Serviços: a seção mantém sempre a mesma cor de fundo (branco); só o conteúdo da aba ativa troca (ilustração + texto, com fade).
- Tipografia: Archivo com eixo de largura (títulos em `font-stretch` 112%) + Figtree (texto). Sem serifa itálica — acentos de título são só `text-azul`, peso normal da família.
- Animações sutis: `Reveal` (fade + leve subida ao entrar na tela), hover discreto (leve elevação/sombra), troca de aba com fade. `MotionConfig reducedMotion="user"` + regra CSS de reduced-motion: quem prefere menos movimento não vê deslocamentos.
- Continua proibido: copy genérica ("soluções", "excelência", "inovação"), inventar dados, banco de imagens, endereço, parceira Central Ar.
- Performance: animar só `transform`/`opacity` leve.
- Componentes: `src/components/motion/Movimento.tsx` (MotionConfig, `Reveal`, easing `SUAVE`), `src/components/secoes/*` (uma seção por arquivo).

## Estrutura da página (ordem)
1. Menu branco fixo: link para o topo com só o selo redondo pequeno do mascote (40–44px), sem o nome ao lado. Abaixo de 1024px: selo + hambúrguer (44px); o botão "Chamar no WhatsApp" fica no topo do menu aberto abaixo de 768px, e no próprio header a partir de 768px. A partir de 1024px: âncoras (Aparelhos, Serviços, Calculadora de BTUs, Unidades).
2. Hero branco: H1, frase de apoio, "Chamar no WhatsApp" + "Ver aparelhos", duas fotos das cidades (Parnaíba: Porto das Barcas; Teresina: Ponte Estaiada) lado a lado no tablet/desktop e empilhadas no celular, com legenda sobre faixa escura; cada foto abre o WhatsApp da unidade correspondente. Sem selo vermelho, sem mascote, sem cartões flutuantes no hero. H1 32px abaixo de 360px para "Ar-condicionado" não quebrar.
   - Fotos: originais em `assets-originais/`, cópias otimizadas em `public/images/cidades/`. Não inventar créditos.
3. Serviços: 4 cards iguais com ilustração própria (SVG no estilo do mascote) e "Pedir pelo WhatsApp".
4. Aparelhos: carrossel com setas (4 visíveis desktop, 2 tablet, 1 celular), card = foto 4:3, marca, tipo, faixa de BTUs, "Ver mais".
5. Marcas que trabalhamos (texto, sem logos).
6. Calculadora de BTUs (estimativa; resultado vai na mensagem do WhatsApp).
7. Unidades: 2 blocos com cidade/UF, telefone, horário e botão WhatsApp. Sem endereço.
8. Rodapé navy em colunas.
9. Widget flutuante: botão redondo em todas as larguras, aria-label "Falar com um especialista no WhatsApp"; texto "Em dúvida? Fale com um especialista" aparece no foco do teclado e no hover (desktop). Fica oculto enquanto o hero está na tela e sempre que ficaria por cima de um link/botão. Rodapé com pb-28 para não ser coberto.

## SEO (implementado)
- URL do site: `NEXT_PUBLIC_SITE_URL` (Vercel → Settings → Environment Variables). Fallback: `VERCEL_PROJECT_PRODUCTION_URL`, depois localhost. Fonte: `src/config/site.ts`.
- Metadados no `layout.tsx`: title, description, canonical, Open Graph e Twitter card com `public/images/og-portalfrio.jpg` (1200×630, recorte do Porto das Barcas).
- JSON-LD `LocalBusiness` (uma entrada por unidade) em `src/components/DadosEstruturados.tsx`: nome, telefone internacional, `openingHours` Mo-Sa 08:00-18:00, `areaServed` cidade/PI. SEM endereço.
- `src/app/robots.ts`, `src/app/sitemap.ts`, `src/app/favicon.ico` + `icon.png` + `apple-icon.png` (mascote em selo redondo, cantos transparentes; apple-icon sobre branco).

## Verificação visual
- Antes de mostrar ao dono: conferir em 1440, 768 e 390px (sem rolagem horizontal, nada abaixo de 14px, fotos dentro das caixas). Feito com Chrome headless via CDP, sem instalar dependências.
- Teste dos links do WhatsApp: `npm test` (node --test, `scripts/whatsapp.test.mjs`).

## Logo
- Original: `assets-originais/logo-original.jpeg.jpeg` (extensão dupla no arquivo original; a cópia em `public/` usa nome limpo).
- 1375×1144, JPEG, fundo preto baked-in, SEM transparência. Não existe versão PNG transparente.
- Como o fundo do site é branco: o mascote aparece SEMPRE dentro do selo redondo preto (`SeloMascote`, com anel branco + contorno navy), para o preto parecer intencional. Usa `public/images/mascote.jpg`, recorte quadrado só do mascote. Nunca retângulo preto solto. Nunca recortar o fundo automaticamente.
- Header: só o selo redondo pequeno do mascote, sem o nome ao lado (decisão do dono em 08/12/2026: o nome não pode se repetir na página; aparece por extenso só no rodapé). Alt da imagem: "Mascote da PortalFrio Refrigeração". Nunca o JPEG retangular solto.
- O lema na logo tem contraste 1,09:1 sobre o preto (invisível): recriar como texto HTML.
- Mascote só em momentos pontuais: header, rodapé e widget flutuante. NÃO no hero. O resto do site é mais clean que a logo.

### Paleta medida na logo (amostragem de pixels, cor dominante por região)
| Token sugerido | Hex | Origem |
|---|---|---|
| preto | `#000000` | fundo da logo |
| navy-950 | `#020A1B` | caixa atrás do texto |
| navy-900 | `#051D4A` | filetes do lema |
| azul-frio | `#015DC0` | letras "FRIO" |
| azul-frio-escuro | `#014CA8` | sombra de "FRIO" |
| azul-boné | `#015FD5` | boné |
| azul-elétrico | `#017CEB` | contorno/brilho do texto |
| azul-gelo | `#038CF8` | anel do oval |
| azul-claro | `#59A8F7` | highlight do boné |
| branco-portal | `#F4F7F9` | "PORTAL" |
| prata-claro | `#EEEDEF` | "REFRIGERAÇÃO" (topo) |
| prata | `#BDBEC0` | "REFRIGERAÇÃO" (meio) |
| prata-escuro | `#8F8F91` | "REFRIGERAÇÃO" (base) |
| vermelho-caixa | `#C5010A` | caixa de ferramentas (acento pontual) |

Contraste (WCAG): `#015DC0` sobre branco 6,31 ✔ · `#015DC0` sobre `#020A1B` 3,13 (só texto grande/ícones) · `#038CF8` sobre `#020A1B` 5,75 ✔ · `#C5010A` sobre branco 6,21 ✔ · `#C5010A` sobre `#020A1B` 3,19 (só texto grande).
Status: paleta medida na logo (referência histórica). Na direção "Clean" (ver acima) o site usa só `azul` (#015DC0) como acento, `navy` (#051D4A) no rodapé e `tinta`/`texto`/`suave`/`gelo` como neutros — sem vermelho, sem as variações de azul da tabela acima. **Importante:** azul (`#015DC0`) sobre navy (`#051D4A`) dá só ~2,6:1 — não usar texto azul sobre fundo navy (o rodapé usa branco para texto/acento, não azul).

## Vitrine de produtos (sem preço)
Card mostra APENAS: imagem, nome = marca, capacidade "9.000 a 24.000 BTUs", link "Ver mais". Sem modelo, preço, garantia, selos em texto ou consumo.

| id | Marca | Arquivo | Obs. |
|---|---|---|---|
| hisense | Hisense | conjunto-ar-condicionado-split-inverter-hisense.jpg | foto já tem selos de garantia/Procel — não repetir em texto |
| tcl | TCL | 01-ar-condicionado-tcl-breezein-ai-conjunto.jpg | |
| electrolux | Electrolux | conjunto-evap-cond-electrolux.jpg | |
| gree | Gree | arcondiconado-inverter-R32-GREE.jpg | |
| lg | LG | ar-condicionado-lg-dual-inverter-bi-split.jpg | bi-split (2 evaporadoras); etiqueta "2 ambientes"; faixa 9.000 a 24.000 BTUs (decisão final) |

- Dados em `src/data/produtos.ts`: `{ id, marca, imagem, btuMin, btuMax, etiqueta? }`.
- Formatação "9.000 a 24.000 BTUs" por função utilitária. Nenhum texto de BTU digitado em componente.
- Fotos têm fundo branco: exibir sempre em cartões claros, nunca soltas em seção escura.

## Fluxo "Ver mais" → WhatsApp
- "Ver mais" em TODOS os cards; o card inteiro também é clicável. NÃO leva ao site de parceira.
- Abre modal/bottom sheet acessível (ESC e clique fora fecham, foco preso, foco devolvido): "De onde você é? Escolha a unidade mais perto de você" + 2 opções grandes: Parnaíba e Teresina.
- Ao escolher: abre WhatsApp da unidade com mensagem pré-preenchida, ex.:
  "Olá, PortalFrio Parnaíba! Tenho interesse nos ar-condicionados Hisense (9.000 a 24.000 BTUs). Pode me passar as opções e mais informações?"
- Lembrar unidade (localStorage com try/catch), pular o modal nas próximas vezes e oferecer jeito simples de trocar de unidade.

## WhatsApp — regras técnicas
- Números SOMENTE em `src/config/unidades.ts`, só dígitos, formato 55+DDD+número.
- Uma única função utilitária gera `https://wa.me/<numero>?text=<encodeURIComponent(mensagem)>`.
- Teste/script valida: começa com 55, 13 dígitos, só números; links começam exatamente com `https://wa.me/5586995127296?text=` e `https://wa.me/5586994240073?text=`.
- Número placeholder/inválido = botão desabilitado + `console.warn`. Nunca link quebrado em silêncio.
- Links externos: `target="_blank"` + `rel="noopener noreferrer"`.

## Direção criativa
- Nada de cara de template (gradiente roxo, cards todos iguais, "Soluções inovadoras"). Identidade ligada a frio, clima, conforto térmico.
- Espaçamento generoso, hierarquia tipográfica forte, uma única cor de marca (azul). Sem vermelho.
- Interações com propósito: seletor de unidade, calculadora de BTUs (estimativa; visita técnica confirma; recomendar dentro de 9.000–24.000; acima disso, orientar a chamar no WhatsApp), scroll sutil, hover refinado.
- Acessibilidade (contraste, foco visível, alt, prefers-reduced-motion), performance (next/image, next/font), SEO local (title, description, OG, LocalBusiness só com dados reais: nome, cidades, telefones, openingHours; SEM endereço).

## Etapas
0. Perguntas + CLAUDE.md + paleta + 2 conceitos
1. Setup + design system
2. Header + Hero
3. Serviços
4. Vitrine + modal de unidade + WhatsApp (com teste dos links)
5. Unidades e contato
6. Interações extras + animações
7. Responsivo, performance, SEO, acessibilidade
8. Deploy na Vercel ← atual (etapas 1–7 concluídas)

Ao fim de cada etapa: checks, `npm run dev`, resumo do que mudou, pendências `[PREENCHER]`, esperar feedback.
