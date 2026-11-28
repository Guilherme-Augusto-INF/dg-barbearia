# DESIGN — DG Barbearia

## 1. Direção visual

**“Barbearia de bairro, editorial e premium.”** Nada de neon, gradiente roxo,
partículas ou emoji. A referência é o visual de barbearia contemporânea:
preto quente, papel creme, cobre, tipografia condensada de cartaz e fotos reais
com grão. A página deve parecer feita por um designer, não por um template.

### Referências consultadas

- Instagram @dg_barbeearia (fotos, bio, tom de voz).
- Google Maps / Fresha / Agende.ee (dados e fotos).
- Biblioteca interna `Referencias/barbearias-beleza-estetica-spas/`
  (conceitos 01–03): paleta escura + fundo claro, tipografia sans, seções
  editoriais. **Decisão própria:** usar uma direção mais “cartaz de barbearia”
  (Anton + Instrument Serif) em vez do sans neutro dos conceitos.

### Elementos aproveitados como inspiração

- Estrutura editorial com numeração de seções.
- Faixa de texto contínua (marquee) entre blocos.
- Grade assimétrica de fotos.
- Rodapé com marca grande.

### Decisões próprias

- Fundo creme (#F3EDE4) com blocos em preto quente (#0B0A09), alternando.
- Acento cobre (#C0763C) usado só em CTAs, números e detalhes.
- Verde-oliva (#6B6F45) apenas como cor de apoio em selos/tags.
- Textura de grão sutil (SVG/CSS) para tirar o aspecto “plástico”.
- Cantos levemente arredondados (2–6 px), não cards flutuantes.

## 2. Paleta

| Token | Hex | Uso |
| --- | --- | --- |
| `--ink` | `#0B0A09` | fundo escuro, texto principal |
| `--coal` | `#141210` | blocos escuros alternados |
| `--cream` | `#F3EDE4` | fundo claro |
| `--sand` | `#D9CBB8` | texto secundário em fundo escuro |
| `--muted` | `#6E655B` | texto secundário em fundo claro |
| `--copper` | `#C0763C` | destaque, CTA, números |
| `--copper-dark` | `#9A5A2A` | hover do CTA |
| `--olive` | `#6B6F45` | selos e tags |
| `--line` | `rgba(11,10,9,.14)` | divisórias |

Contraste: `--cream` sobre `--ink` ≈ 15:1; `--copper` sobre `--ink` ≈ 5,3:1;
`--muted` sobre `--cream` ≈ 5,1:1.

## 3. Tipografia

- **Display:** Anton (400), auto-hospedada. Títulos em caixa alta, tracking
  levemente negativo, `line-height: .92`.
- **Acento editorial:** Instrument Serif italic (400) para uma palavra por
  título (ex.: *gelada*). Auto-hospedada.
- **Texto:** Inter (variável 400–600), auto-hospedada.
- Escala fluida: `clamp()` entre 2rem e 6,5rem no h1.
- Nunca usar mais de 3 famílias; peso bold só em labels e CTAs.

## 4. Layout

- Largura máxima: 1240 px; gutter 24 px (mobile) / 48 px (desktop).
- Hero 12 colunas: 7 texto / 5 foto, com a foto “quebrando” a grade em telas grandes.
- Seções com respiro vertical de 96–140 px.
- Faixa marquee com 64 px de altura, bordas superior/inferior.
- Galeria: mosaico 4 colunas com itens de alturas diferentes (CSS grid).
- Avaliações: cards em 3 colunas, 1 no mobile; abas em linha horizontal rolável.

## 5. Componentes

- **Botão primário:** fundo cobre, texto creme, seta, hover cobre-escuro,
  foco visível de 3 px.
- **Botão secundário:** contorno 1 px, texto creme/ink conforme o fundo.
- **Selo de nota:** bloco preto com “5,0”, 5 estrelas e “23 avaliações”.
- **Card de avaliação:** topo com estrelas + selo “Google”, texto, rodapé com
  autor e tempo relativo.
- **Linha de serviço:** número em Anton, nome, descrição curta, link “Agendar”.
- **Mapa:** iframe do Google Maps em `loading="lazy"`, com endereço e botão rota.
- **Menu mobile:** painel em tela cheia, fecha com ESC e clique no link.

## 6. Responsividade

| Breakpoint | Ajustes |
| --- | --- |
| ≥ 1200 px | hero 7/5, galeria 4 colunas, avaliações 3 colunas |
| 768–1199 px | hero 6/6, galeria 2 colunas, avaliações 2 colunas |
| 480–767 px | hero empilhado (texto → foto), galeria 2 colunas, menu hamburger |
| < 480 px | 1 coluna, h1 2,6rem, cards com respiro 20 px |

A adaptação não é só “encolher”: no mobile a foto do hero passa a ser a
abertura visual, os cards de avaliação viram carrossel horizontal com scroll
snap e a tabela de horários vira lista.

## 7. Movimento

- Entrada de seções com `IntersectionObserver` (translateY 16 px + opacity).
- Marquee contínuo (pausa em `prefers-reduced-motion`).
- Hover de galeria: leve zoom na imagem, sem scale no texto.
- Nada de parallax, cursor customizado ou animação que atrase a leitura.

## 8. Registro de decisões

- Fotos: 2 do Google Meu Negócio (alta) + 5 capas do Instagram (361–609 px).
  As capas são usadas em tamanho pequeno de propósito, para não pixelar.
- Logo: foto de perfil do Instagram (150 px), usada em tamanho pequeno.
- Sem preços: nenhuma fonte confirmada; seção de serviços não inventa valores.
- Crédito das fotos no rodapé, com aviso de direitos dos respectivos autores.