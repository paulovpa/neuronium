# Diário de Prompt: Estilo da Dashboard

**Data:** 29-11-2026 · **IA utilizada:** Claude · **Parte do site:** Página Dashboard (`dashboard.html` e `dashboard.css`)

---

## Contexto

A Dashboard mostra ao usuário logado as estatísticas das suas partidas no Mentalis. Eu já tinha definido todos os dados, os indicadores e os gráficos no Chart.js, e a estrutura HTML da página já estava pronta, com o menu lateral padrão. Faltava o design.

Pedi que a IA desenvolvesse a especificação e o plano de implementação, sem gerar código, para que eu analisasse antes. Na análise, defini a paleta da página: sem gradientes, fundo bege da marca, cards brancos com borda bege mais escura e textos no azul-escuro do site. Só depois dessa definição liberei a implementação, etapa por etapa.

## Objetivo

- Desenvolver o design da Dashboard somente com CSS, seguindo a identidade visual do Neuronium.
- Deixar cada indicador fácil de ler e preparar os cards de gráfico para o Chart.js.

## Prompt 1: Especificação e plano de implementação

### Especificação da feature

#### 1. Contexto

O Neuronium é um site sobre neurociência e hábitos, com o jogo **Mentalis**, em que o herói enfrenta vilões do dia a dia usando feitiços. Cada partida jogada é gravada no banco: o vilão enfrentado, o início e o fim, a vitória ou a derrota, os pontos de experiência e quantas vezes cada feitiço foi usado.

A página **Dashboard** mostra ao usuário logado as estatísticas das partidas dele. A estrutura HTML da página já está pronta, com o menu lateral padrão do site e os indicadores definidos:

**Minhas estatísticas**
- Vilão mais enfrentado (nome do `vilao`)
- Partidas jogadas (contagem de `partida`)
- Tempo jogado (soma do início ao fim de cada `partida`)
- Pontos ganhos (soma do `pontosExp` da `partida`)
- Top 1 feitiço mais usado (nome do `feitico`)

**Gráficos (Chart.js)**
- Taxa de vitórias, em rosca
- 5 feitiços mais usados, em barras

O que deve ser feito neste tópico: usar a estrutura HTML existente como base e não alterar os indicadores nem os gráficos definidos.

---

#### 2. Objetivo

Desenvolver o design da Dashboard **somente com CSS**, seguindo a identidade visual do Neuronium, para que a página pareça parte do site e deixe cada indicador fácil de ler.

O que deve ser feito neste tópico: criar o arquivo `dashboard.css` com todo o estilo da página.

---

#### 3. Escopo

**Faz parte:**
- O arquivo `dashboard.css`.
- O fundo da página da Dashboard.
- O layout da área principal (`<main>`): título, subtítulo e as três seções (`#dash_kpis`, `#dash_destaques`, `#dash_graficos`).
- O estilo dos cards (`.dash_card`) e dos textos dentro deles (`.dash_card_titulo`, `.dash_card_valor`, `.dash_card_detalhe`).
- O espaço reservado aos gráficos (os cards com `<canvas>`), com tamanho definido.
- O comportamento da página em telas menores.

**Não faz parte:**
- Os endpoints da dashboard e o `fetch` dos dados.
- A configuração dos gráficos no Chart.js (as cores das barras e da rosca são definidas no JavaScript, não no CSS).
- Mudanças no `global.css` e no menu lateral.
- Mudanças na estrutura HTML, exceto a importação do `dashboard.css` no `<head>`.

O que deve ser feito neste tópico: manter toda a implementação dentro do `dashboard.css`.

---

#### 4. Funcionalidades

1. **Cabeçalho da página:** o título "Painel do Mago" e o subtítulo das estatísticas, no estilo dos títulos do site.
2. **Linha de indicadores (KPIs):** 3 cards lado a lado: partidas jogadas, tempo jogado e pontos de experiência.
3. **Linha de destaques:** 2 cards lado a lado: vilão mais enfrentado e feitiço mais usado, cada um com o nome em destaque e um detalhe abaixo (quantas vezes).
4. **Linha de gráficos:** 2 cards lado a lado: a rosca de vitórias × derrotas e as barras dos 5 feitiços mais usados.
5. **Responsividade:** em telas menores, os cards passam a ocupar menos colunas, sem cortar o conteúdo.

O que deve ser feito neste tópico: estilizar cada um dos 5 itens, nesta ordem de cima para baixo na página.

---

#### 5. Regras

- **Paleta da página:**
  - fundo da página em `--fundo-primario` (#f0e4d3);
  - cards em branco, `--elem-primaria` (#ffffff), sem gradientes;
  - textos em `--elem-secundaria` (#1C2B40);
  - borda dos cards num tom mais escuro que o `--fundo-primario`, da mesma família bege.
- **Variáveis do site:** usar as variáveis do `global.css` para as cores acima; a única cor nova é o tom da borda.
- **Tipografia do site:** títulos em **Playfair Display** itálico, textos em **Inter** (fonte padrão do `global.css`).
- **Padrão dos cards do site:** `border-radius` de 20px e a sombra `0 6px 18px rgba(1, 14, 22, 0.25)`, os mesmos dos cards da Minha Jornada e da página inicial.
- **Classes para estilo, ids para o JavaScript:** o estilo comum fica nas classes (`.dash_card` e as dos textos); os ids (`kpi_partidas`, `destaque_vilao`...) ficam livres para o `fetch` preencher depois.
- **Seletores iguais ao HTML:** `.` para class e `#` para id, conforme o HTML.
- **Valores válidos:** toda medida diferente de zero com unidade; sem `!important`.
- **Não depender dos números de exemplo:** os cards devem continuar alinhados com valores maiores ou menores (ex.: tempo `120:05:30`, e nomes longos).

O que deve ser feito neste tópico: conferir cada regra durante a implementação e na revisão final.

---

#### 6. Interface

**Fundo da página**
- Toda a página da Dashboard com o fundo `--fundo-primario` (#f0e4d3).

**Área principal**
- Respeita o espaço do menu lateral fixo (o `margin-left` do `main` vem do `global.css`).
- Conteúdo em coluna, com espaço igual entre o cabeçalho e as três linhas.

**Cabeçalho**
- Título "Painel do Mago" em Playfair Display itálico, na cor `--elem-secundaria`, como o título da Minha Jornada.
- Subtítulo menor, em Inter, também em `--elem-secundaria`, com peso mais leve.

**Cards (`.dash_card`)**
- Fundo branco `--elem-primaria` (#ffffff), sem gradiente.
- Borda num tom bege mais escuro que o fundo da página, para o card se destacar do `--fundo-primario`.
- Cantos de 20px, sombra padrão e espaçamento interno.
- Conteúdo em coluna: título do card em cima, valor no meio, detalhe embaixo.
- Todos os textos em `--elem-secundaria` (#1C2B40), diferenciados pelo tamanho, peso e fonte:
  - `.dash_card_titulo`: texto pequeno, em Inter;
  - `.dash_card_valor`: o maior texto do card, em Playfair Display;
  - `.dash_card_detalhe`: texto pequeno, em Inter, com peso mais leve.

**Linhas**
- `#dash_kpis`: grid de 3 colunas iguais.
- `#dash_destaques`: grid de 2 colunas iguais, com os mesmos cards brancos das outras linhas.
- `#dash_graficos`: grid de 2 colunas; cada card com altura fixa, para o Chart.js não esticar o gráfico.

**Telas menores**
- Até 1280px: KPIs continuam em 3 colunas, com textos menores.
- Até 768px: todas as linhas em 1 coluna (o menu lateral já fica compacto pelo `global.css`).

O que deve ser feito neste tópico: seguir essa organização visual e os tokens de cor e fonte indicados.

---

#### 7. Critérios de aceitação

- A página carrega o `dashboard.css` e o estilo aparece sem erros no F12 (nenhuma linha riscada como inválida).
- O fundo da página é `--fundo-primario`, os cards são brancos com borda bege mais escura, e todos os textos estão em `--elem-secundaria`.
- Nenhum card tem gradiente.
- A Dashboard usa as mesmas fontes, cantos e sombras das outras páginas internas do site.
- Os 3 KPIs, os 2 destaques e os 2 gráficos aparecem nas linhas e quantidades definidas.
- O valor de cada card se destaca do título pelo tamanho e pela fonte.
- Os cards de gráfico têm altura fixa e o `<canvas>` cabe dentro deles.
- Trocar os números de exemplo por valores maiores ou nomes longos não quebra o alinhamento.
- Em 768px de largura, os cards ficam em 1 coluna e nada é cortado.
- Nenhum estilo do `global.css` ou de outra página foi alterado.

O que deve ser feito neste tópico: validar cada critério no navegador, em tela cheia e em 768px.

### Plano de implementação

#### 1. Instruções para o plano

**Pedido 1: desenvolver o design da Dashboard**
> Com base no design do site Neuronium, quero desenvolver a feature dashboard. Já defini todos os dados que irão na dashboard, os indicadores que serão mostrados ao usuário e os gráficos no Chart.js. Quero que se baseie na estrutura que já defini. O código HTML já está pronto: a implementação consistirá somente no desenvolvimento do design através do CSS.

**Pedido 2: especificação e plano antes do código**
> Desenvolva a especificação e o plano de implementação. Não gere o código ainda: após a minha análise do plano de implementação, definirei os próximos passos.

**Pedido 3: paleta da página**
> Não terá gradientes nos cards. O fundo será na cor fundo primário (#f0e4d3), os cards serão na cor branca (#ffffff), os textos serão na cor `var(--elem-secundaria)` (#1C2B40), e cada card terá uma borda mais escura que o #f0e4d3.

---

#### 2. Plano final

**Forma de trabalho:** implementar o CSS por etapas, de fora para dentro (página → cabeçalho → card → linhas → textos), conferindo cada etapa no navegador antes da próxima. Usar as variáveis, fontes e padrões de card que já existem no site; a única cor nova é o tom da borda dos cards.

##### Etapa 1: Preparação
**Entregas:**
- O `<link>` do `dashboard.css` no `<head>` do `dashboard.html`, depois do `global.css`.
- A retirada do `index.css` do `<head>`, que não é usado nesta página.
- A lista dos tokens usados na página:
  - fundo da página: `--fundo-primario` (#f0e4d3);
  - fundo dos cards: `--elem-primaria` (#ffffff);
  - textos: `--elem-secundaria` (#1C2B40);
  - borda dos cards: um tom bege mais escuro que o `--fundo-primario`;
  - fontes: Playfair Display e Inter;
  - padrão de card: cantos de 20px e sombra `0 6px 18px rgba(1, 14, 22, 0.25)`.

##### Etapa 2: Fundo da página e cabeçalho
**Entregas:**
- O fundo da página da Dashboard em `--fundo-primario`.
- O `main` organizado em coluna, com espaço igual entre o cabeçalho e as três linhas.
- O título "Painel do Mago" em Playfair Display itálico, em `--elem-secundaria`.
- O subtítulo das estatísticas, menor, em Inter, com peso mais leve.

##### Etapa 3: Card base (`.dash_card`)
**Entregas:**
- O card padrão: fundo branco, borda bege mais escura que o fundo, cantos de 20px, sombra, espaçamento interno e conteúdo em coluna.
- Os 3 textos do card, todos em `--elem-secundaria`:
  - `.dash_card_titulo`: pequeno, em Inter;
  - `.dash_card_valor`: o maior, em Playfair Display;
  - `.dash_card_detalhe`: pequeno, em Inter, com peso mais leve.

##### Etapa 4: Linhas de indicadores e destaques
**Entregas:**
- `#dash_kpis`: grid de 3 colunas iguais, com os 3 cards na mesma altura.
- `#dash_destaques`: grid de 2 colunas iguais.
- O teste com nomes longos de vilão e de feitiço, para conferir a quebra de linha.

##### Etapa 5: Linha de gráficos (`#dash_graficos`)
**Entregas:**
- O grid de 2 colunas.
- A altura fixa nos cards de gráfico, com o `<canvas>` ocupando o espaço restante abaixo do título do card.
- O card pronto para receber a rosca e as barras do Chart.js, sem esticar a página.

##### Etapa 6: Telas menores
**Entregas:**
- Até 1280px: os KPIs continuam em 3 colunas, com textos menores.
- Até 768px: todas as linhas em 1 coluna, aproveitando o menu lateral compacto do `global.css`.

##### Etapa 7: Revisão final
**Entregas:**
- A conferência dos critérios de aceitação da especificação.
- A verificação no F12 de que nenhuma propriedade aparece riscada como inválida.
- O teste com valores maiores que os de exemplo (ex.: tempo `120:05:30`).

---

#### 3. O que fica para depois

- Os endpoints da dashboard (`/dashboard/resumo`, `/dashboard/vilaoMaisEnfrentado` e `/dashboard/feiticosMaisUsados`).
- O `fetch` que troca os valores de exemplo pelos dados do usuário logado.
- A configuração dos gráficos no Chart.js, incluindo as cores da rosca e das barras.

## Resultado

- Foi criado o `dashboard.css` com o fundo da página, o cabeçalho "Painel do Mago", o card base e as três linhas: 3 KPIs, 2 destaques e 2 gráficos.
- Os cards seguem o padrão do site (cantos de 20px e a mesma sombra), com fundo branco, borda bege mais escura e textos em `--elem-secundaria`, sem gradientes.
- Os cards de gráfico têm altura fixa, prontos para receber a rosca e as barras do Chart.js.
- Validei cada etapa no navegador, conferi no F12 que nenhuma propriedade aparecia como inválida e testei com valores maiores e nomes longos, em tela cheia e em 768px.

## O que aprendi

- Usar classes para o estilo e ids para o JavaScript separa as responsabilidades: o CSS não depende dos ids, e o `fetch` pode preencher os valores sem afetar o visual.
- O Chart.js ocupa o espaço do elemento pai. Se o card não tiver altura definida, o gráfico estica a página, por isso a altura fixa nos cards de gráfico.
- O F12 mostra riscadas as propriedades inválidas, o que torna fácil encontrar erros de CSS sem adivinhação.
- Testar com valores maiores que os de exemplo (como `120:05:30` e nomes longos) revela problemas de alinhamento antes de os dados reais chegarem.
- Reaproveitar as variáveis, as fontes e o padrão de card do site faz a página parecer parte do Neuronium, com apenas uma cor nova.
