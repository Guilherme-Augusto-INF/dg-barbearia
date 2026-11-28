# PRD — DG Barbearia (Carapicuíba/SP)

## 1. Resumo

Landing page de página única para a **Barbearia Dg Dogão**, barbearia de bairro
no Altos da Santa Lucia, Carapicuíba/SP. O site deve apresentar a barbearia,
serviços, fotos reais, avaliações do Google Meu Negócio e conversão direta para
o WhatsApp.

## 2. Dados confirmados (fontes)

| Dado | Valor | Fonte |
| --- | --- | --- |
| Nome no Google | Barbearia Dg Dogão | Google Maps (consultado em 28/11/2026) |
| Nome no Instagram | Dg Barbearia Carapicuiba (@dg_barbeearia) | Instagram |
| Endereço | Estrada do Jacarandá, 515 — Altos da Santa Lucia, Carapicuíba/SP, 06361-400 | Google Maps |
| Telefone / WhatsApp | (11) 94764-8563 | Google Maps / Instagram |
| Instagram | instagram.com/dg_barbeearia | Google Maps / Instagram |
| Facebook | facebook.com/1272907052743454 | Google Maps |
| Horário | Seg–Sex 09:00–21:00 · Sáb 08:00–19:00 · Dom fechado | Google Maps / Fresha |
| Avaliação | 5,0 (23 avaliações) | Google Maps |
| Bio | “Barba, cabelo, bigode e cerveja gelada” | Instagram |
| Atendimento | Por hora marcada | Google Maps / Instagram |

### Conflito verificado

O Instagram declara “Atendimento de Ter a Sáb”, mas o Google Maps e o Fresha
listam segunda a sexta 09:00–21:00. **Decisão:** usar o horário do Google
(mais recente e completo) e sinalizar no rodapé que horários devem ser
confirmados pelo WhatsApp.

### Pendências (não inventadas)

- Preços de serviços (não publicados em nenhuma fonte).
- Nome dos barbeiros (apenas “Júnior Lima” aparece em uma avaliação).
- Ano de fundação.
- Fotos em alta resolução de todos os serviços.

## 3. Objetivo comercial

1. Ser encontrada no Google para “barbearia em Carapicuíba / Altos da Santa Lucia”.
2. Levar o visitante ao WhatsApp com um clique.
3. Provar qualidade com a nota 5,0 e avaliações reais.
4. Ter uma página rápida, responsiva e sem dependências pesadas.

## 4. Público

Homens e responsáveis por crianças da região de Carapicuíba, Osasco e entorno,
que buscam corte, barba e um ambiente de bairro com atendimento por hora marcada.

## 5. Escopo

### Incluído

- Página única com: hero, faixa de serviços, sobre, serviços, galeria,
  avaliações com abas, localização/horários, CTA final e rodapé.
- 6 avaliações reais pré-carregadas (3 completas + 3 trechos do resumo do Google).
- Filtros por tema nas avaliações (Todas, Atendimento, Ambiente, Cortes).
- Links diretos para WhatsApp, Instagram, Facebook e Google Maps.
- SEO local (Schema.org `BarberShop`), Open Graph, metadados.
- Acessibilidade (contraste, foco, navegação por teclado, `prefers-reduced-motion`).

### Não incluído

- Preços, promoções e cadastro/login.
- Formulário de contato (a conversão é por WhatsApp).
- Integração com sistema de agendamento (não existe um confirmado).
- Domínio, hospedagem e publicação (não autorizados nesta tarefa).

## 6. Critérios de aceite

- [ ] Carrega sem erros de console.
- [ ] Layout correto em 360 px, 768 px, 1280 px e 1920 px.
- [ ] Todas as imagens têm `alt`, dimensões e carregamento otimizado.
- [ ] Abas de avaliação funcionam por mouse e teclado.
- [ ] Links de WhatsApp/Maps/Instagram abrem corretamente.
- [ ] Contraste mínimo AA nos textos.
- [ ] Nenhum dado inventado (preços, nomes, datas).
- [ ] Lighthouse mobile ≥ 90 em Performance/Acessibilidade/SEO (quando auditado).