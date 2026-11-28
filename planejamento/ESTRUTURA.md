# ESTRUTURA — DG Barbearia

## 1. Página única (`index.html`)

```
Header fixo
  ├─ logo (foto do perfil + DG BARBEARIA / CARAPICUÍBA)
  ├─ div.nav (sem tag <nav>): Sobre · Serviços · Galeria · Avaliações · Onde estamos
  ├─ CTA WhatsApp
  └─ botão menu (mobile)

1. Hero (#topo)
   ├─ eyebrow: BARBEARIA EM CARAPICUÍBA · ALTOS DA SANTA LUCIA
   ├─ h1: Barba, cabelo, bigode e cerveja gelada.
   ├─ texto de apoio + selo 5,0 (23 avaliações)
   ├─ CTAs: Agendar no WhatsApp / Ver avaliações
   └─ foto de capa + card flutuante “Hora marcada”

2. Faixa marquee
   CORTE · BARBA · BIGODE · CERVEJA GELADA · HORA MARCADA ·

3. Sobre (#sobre)
   ├─ coluna de texto (eyebrow, h2, 2 parágrafos, lista de 3 pontos)
   └─ coluna de foto (sobre.webp) + selo “Desde sempre no bairro”
      (sem ano inventado; texto “Barbearia de bairro”)

4. Serviços (#servicos)
   ├─ cabeçalho + nota “Valores sob consulta”
   └─ 4 linhas numeradas: 01 Cabelo · 02 Barba · 03 Bigode · 04 Cerveja gelada
      (cada linha com descrição curta e link “Agendar”)

5. Galeria (#galeria)
   ├─ cabeçalho + link “Ver Instagram”
   └─ mosaico de 5 fotos (capas reais do Instagram)

6. Avaliações (#avaliacoes)
   ├─ cabeçalho + selo agregado 5,0 / 23 avaliações / link Google
   ├─ abas: Todas (6) · Atendimento · Ambiente · Cortes
   └─ grade de cards (6 avaliações reais)

7. Onde estamos (#onde-estamos)
   ├─ coluna esquerda: endereço, horários (tabela), telefone, Instagram
   ├─ coluna direita: iframe do Google Maps
   └─ CTAs: Traçar rota / WhatsApp

8. CTA final
   └─ “Bora marcar seu horário?” + botão WhatsApp + telefone

Footer
   ├─ marca + div.footer__nav (sem tag <nav>)
   ├─ créditos de fotos e aviso de horários
   └─ © ano (JS) + “Voltar ao topo”
```

## 2. Componentes reutilizáveis

- `.container` — largura máxima + gutters.
- `.eyebrow` — label em caixa alta com ponto cobre.
- `.btn` / `.btn--primary` / `.btn--ghost` — botões.
- `.section` / `.section--dark` — blocos de seção.
- `.card-review` — card de avaliação.
- `.stars` — 5 estrelas (SVG inline, `aria-hidden`).
- `.marquee` — faixa contínua.
- `.gallery-item` — item do mosaico.
- `.hours` — tabela de horários.

## 3. Estados e interações

- Header: transparente no topo, fundo creme com borda ao rolar.
- Menu mobile: `hidden` por padrão, abre em tela cheia, foco preso, ESC fecha.
- Abas de avaliação: `role="tablist"`, setas movem o foco, Enter ativa.
- Galeria: hover com zoom; clique abre a imagem em tela cheia (dialog nativo).
- Rolagem interna: **somente via JS** (`scrollIntoView`), sem fragmento na URL.
  O CSS usa `scroll-behavior: auto`; o smooth é aplicado pelo JS e respeita
  `prefers-reduced-motion`.
- Scroll reveal: adiciona `.is-visible`; desativado com `prefers-reduced-motion`.
- WhatsApp flutuante: aparece após 600 px de scroll, some no footer.

## 4. Arquivos

```
dg-barbearia/
├─ index.html
├─ css/style.css
├─ js/main.js
├─ assets/
│  ├─ images/ (hero, sobre, galeria-1..5, logo, og)
│  └─ fonts/ (anton, instrument-serif, inter)
├─ planejamento/ (PRD, DESIGN, ESTRUTURA, CONTEUDO)
└─ README.md
```

## 5. Integrações

- WhatsApp: `https://wa.me/5511947648563?text=...` (link direto, sem API).
- Instagram: link externo.
- Facebook: link externo.
- Google Maps: iframe público `output=embed` + link de rota.
- Nenhum formulário, pixel ou rastreamento (privacidade).