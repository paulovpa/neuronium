# Diário de Prompt: Tela Inicial e Área Logada

**Data:** 21-11-2026 · **IA utilizada:** Claude · **Parte do site:** Página index (pré-login), página início (pós-login) e header das páginas internas

---

## Contexto

Com o cadastro e o login prontos, eu precisava reorganizar as duas telas de entrada do Neuronium. A `index.html` passaria a ser só uma entrada pública com header e banner, e a `inicio.html` reuniria, numa única página, as seções que contam a minha história, apresentam a neurociência e mostram prévias das outras áreas do site. As páginas internas trocariam o menu lateral pelo header da área logada.

Todos os textos das seções foram escritos e aprovados por mim. Pedi que a IA me enviasse os textos em Markdown antes de gerar qualquer código, e só depois de revisar e ajustar o conteúdo liberei a implementação.

Antes de começar, também pedi que a IA avaliasse, considerando o custo em tokens, se valia mais a pena gerar um protótipo estático ou implementar direto. Depois, pedi a divisão em etapas, refiz essa divisão em etapas menores e só aprovei o plano quando ficou claro como cada entrega seria validada.

## Objetivo

- Criar uma entrada pública simples (`index.html`) e uma página pós-login (`inicio.html`) que conduza o usuário por universo mágico → neurociência → história pessoal → conexão entre os dois mundos → conteúdo → prévias das outras áreas.
- Fazer toda a navegação pelo header, deixando o menu lateral reservado para a futura tela do jogo.

## Prompt 1: Especificação e plano de implementação

### Especificação da feature

#### 1. Contexto

O **Neuronium** é o projeto individual do 1º semestre de Análise e Desenvolvimento de Sistemas (ADS). É um site educativo de **neurociência comportamental** que usa o universo de Harry Potter como analogia ("a ciência por trás da magia"). O público são pessoas próximas ao autor.

A `index.html` e a `inicio.html` **já existem** no projeto. Esta feature reorganiza as duas telas:
- A `index.html` é a página pública (pré-login) e passa a ter apenas o menu header e um hero com banner.
- A `inicio.html` é a página principal depois do login e passa a reunir, numa única página, as seções que contam a história do autor, apresentam a neurociência e mostram prévias das outras áreas do site.

As páginas internas que hoje usam o menu lateral passam a usar o mesmo header da área logada. O menu lateral fica reservado para a futura tela do game.

**O que deve ser feito neste tópico:**
- Considerar este contexto em todas as decisões de texto, de layout e de UX/UI.
- Partir da `index.html` e da `inicio.html` existentes, sem criar páginas novas do zero.

---

#### 2. Objetivo

Criar uma entrada pública simples e direta (`index.html`) e uma página pós-login (`inicio.html`) que conduza o usuário por **universo mágico → neurociência → história pessoal → conexão entre os dois mundos → conteúdo → prévias das outras áreas**, com navegação pelo header.

**O que deve ser feito neste tópico:**
- Garantir que cada seção tenha um único propósito claro (descrito no tópico 4).
- Garantir que o usuário consiga navegar entre as seções principais e as páginas internas pelo header, sem depender do menu lateral.

---

#### 3. Escopo

**Dentro do escopo:**
- Alterar a `public/index.html` existente:
  - **Manter** no header pré-login apenas o nome Neuronium, o item Início e os botões Entrar e Cadastrar.
  - **Remover** todo o conteúdo abaixo do header e colocar no lugar o hero com banner.
- Alterar a `public/inicio.html` existente:
  - **Substituir** o menu lateral pelo header pós-login.
  - **Remover** o conteúdo atual e colocar no lugar as 9 seções e o rodapé desta especificação.
- Aplicar o header pós-login nas páginas internas `minha_jornada.html`, `palacio_mental.html`, `meu_elo.html` e `praticas.html`, removendo delas o menu lateral.
- Escrever os estilos de cada página **no próprio arquivo CSS da página**, reaproveitando as cores e variáveis do projeto.
- Escrever todo o conteúdo das seções **diretamente no HTML**.
- Garantir layout responsivo (desktop e celular) nas seções da `inicio.html`.

**Fora do escopo:**
- A responsividade do header (será ajustada futuramente).
- A tela do game (o botão Jogar aponta para um link provisório).
- O dashboard, que ficará na pasta `public/dashboard/` e ainda não está planejado.
- O conteúdo das páginas `palacio_mental.html`, `meu_elo.html` e `praticas.html`.
- A `minha_jornada_v2.html`, que não deve ser usada nem alterada.

**O que deve ser feito neste tópico:**
- Antes de alterar, ler as páginas e os CSS atuais para identificar o header, as cores e o background que devem ser reaproveitados.
- Não alterar outras telas nem outros arquivos além dos necessários.

---

#### 4. Funcionalidades

> Todo o conteúdo abaixo deve estar escrito diretamente no HTML. Quando o usuário acessar a página, ele já está lá, sem ser carregado por JavaScript.

##### 4.1 index.html (pré-login)

###### Header pré-login
**O que deve ser feito:**
- Manter o nome **Neuronium** como está, o item **Início** e os botões **Entrar** (`login.html`) e **Cadastrar** (`cadastro.html`).
- Remover os itens "O Neuronium" e "Sobre mim", que levam a páginas inexistentes.
- Aplicar o mesmo header nas telas de login e cadastro.

###### Hero com banner
**O que deve ser feito:**
- Banner com a imagem `assets/imgs/bg-hogwarts.png`.
- Título (h1): *"O poder do cérebro: a verdadeira magia que habita em nós"*.
- Ocupar a tela inteira, descontando a altura do header.
- Fundo da página na cor padrão do Neuronium, `#f0e4d3`, sem a imagem de fundo.

##### 4.2 Header pós-login

**O que deve ser feito:**
- Manter o nome **Neuronium** como está, levando para a `inicio.html`.
- Itens clicáveis das seções, **alinhados no centro do menu**:
  - **Universo Mágico** → seção 2
  - **Neurociência** → seção 3
  - **Jornada** → seção 4
  - **A Conexão** → seção 5
- Item **Palácio Mental**, que leva para a tela `palacio_mental.html` (fica destacado quando o usuário está nessa tela).
- Botão **Jogar**, com link provisório para a futura tela do game, com o estilo:
  ```css
  #menu_principal .menu-item.jogar {
      background: var(--titulo-primaria-light);
      border: 1px solid #fefae6;
  }
  ```
- Botão **Sair**, que faz o logout (apaga a sessão e volta para a `index.html`), com o ícone exibido corretamente, igual ao do botão Entrar.
- Nas páginas internas, os links das seções levam para as seções da `inicio.html` (ex.: `inicio.html#universo`).
- O header deve ocupar a largura útil da tela, sem gerar rolagem horizontal.

##### 4.3 inicio.html (pós-login)

###### Seção 1: Boas-vindas
**O que deve ser feito:**
- Título (h1): *"Bem-vindo(a) ao Neuronium"*.
- Texto: *"Aqui a magia ganha explicação. Descubra como o universo mágico e a neurociência se conectaram e mudaram minha forma de ver o mundo."*

###### Seção 2: O universo de Harry Potter
**O que deve ser feito:**
- Título (h2): *"Um mundo onde tudo pode ser criado."*
- Texto:
  > Harry Potter é uma saga de livros e filmes de ficção que acompanha Harry e seus amigos, jovens bruxos em Hogwarts, uma escola onde se aprende a lançar feitiços, preparar poções e enfrentar criaturas assustadoras. Por trás da magia, a história fala de coragem, amizade, medo, memória e decisões difíceis, temas que também estão dentro de cada um de nós. A jornada atravessa fases importantes da vida de Potter, que cresceu sem imaginar que tinha um dos maiores poderes de todos os tempos: resistência extrema a magias obscuras. Que no nosso mundo poderia ser traduzido como a resiliência de não perder o controle de si.

###### Seção 3: O que é a neurociência
**O que deve ser feito:**
- Título (h2): *"A ciência que estuda a mente em ação"*.
- Apenas 2 breves parágrafos: o primeiro sobre a neurociência comportamental, quando começou a ser estudada e um grande marco (Ivan Pavlov e o condicionamento clássico); o segundo sobre os benefícios dela no dia a dia.
  > A neurociência comportamental estuda como o cérebro e o sistema nervoso se relacionam com o que sentimos, aprendemos e fazemos. Um de seus grandes marcos veio na década de 1890, quando o fisiologista russo Ivan Pavlov percebeu que cães passavam a salivar só de ouvir um som que antecedia a comida: era o condicionamento clássico, a prova de que o cérebro aprende por associação a sons, imagens e experiências passadas. O termo "neurociência" se consolidou nos anos 1960.

  > Entender esses processos ajuda no dia a dia: a criar hábitos melhores, a lidar com emoções difíceis, a estudar de forma mais eficiente e a perceber por que agimos no automático. Ao acordar, escolher o que comer, lembrar de um compromisso, estudar ou praticar algum esporte, o cérebro está trabalhando, e conhecer como ele funciona é um primeiro passo para cuidar melhor dele, lidar com adversidades, promover o sentimento de bem-estar e alcançar nossos objetivos de vida.

###### Seção 4: Minha Jornada (prévia)
**O que deve ser feito:**
- Título (h2): *"Minha Jornada"*.
- Texto: *"Do garoto que viu um filme de bruxos na TV ao Neuronium."*
- Prévia da linha do tempo com os mesmos marcos da `minha_jornada.html`, de forma concisa (ano + título) e em dimensões menores, apenas para o usuário ter uma prévia visual de como é a linha do tempo:
  - 2007 · Era uma vez...
  - 2008 · A imaginação tomou conta
  - 2024 · O momento difícil
  - 2025 · A descoberta da neurociência
- Botão **Explorar a jornada** (`minha_jornada.html`).

###### Seção 5: Da magia à ciência
**O que deve ser feito:**
- Título (h2): *"Da magia à ciência"*.
- Texto:
  > Anos depois, comecei a estudar como o cérebro aprende, sente e decide através de inúmeros fatores internos e externos. E percebi algo curioso: muitos feitiços, poções e elementos mágicos que eu admirava eram metáforas curiosas para processos reais da mente. A saga é inspirada nos livros de J.K. Rowling, que afirmou em diversos momentos ter se baseado em temas de saúde mental para construir a narrativa. O Neuronium nasceu desse encontro na minha história de vida, com a missão de trazer a conexão da magia aos conceitos da neurociência, para ajudar outras pessoas, que assim como eu, querem descobrir a sua magia interna, explorar o poder do seu cérebro e viver com qualidade.
- Elemento visual simples de "ponte" (**Magia ⟶ Ciência**), feito só com HTML e CSS.

###### Seção 6: A ciência por trás de cada feitiço
**O que deve ser feito:**
- Título (h2): *"A ciência por trás de cada feitiço"*.
- 3 cards em degradê, usando as cores existentes do projeto, todos na mesma seção:

| Analogia | Conceito | Texto |
|---|---|---|
| Feitiços repetidos | Hábitos | Feitiços são conjurações mágicas que um bruxo busca na mente e materializa na realidade. Assim como o bruxo treina o mesmo feitiço até acertar, cada repetição fortalece as conexões entre neurônios, e o comportamento fica mais automático. |
| Patrono | Regulação emocional | Patrono é um símbolo de proteção, ele é expressado através do feitiço Expecto Patronum que materializa um animal encantado usando lembranças felizes para proteger o bruxo das ameaças de magias obscuras. Quando nós estamos diante do medo, a amígdala dispara o alerta, e assim como o Patrono, o córtex pré-frontal em conjunto com o hipocampo, ajuda a reavaliar a situação buscando memórias que ajudem a lidar e acalmar essa resposta no corpo. Na prática, o treino dessa resposta consciente é o que chamamos de mindset. |
| Penseira | Hipocampo | A penseira é um objeto mágico, semelhante a uma bacia de pedra rústica com água, que ao mergulhar o rosto, busca memórias profundas da mente, que ajudam o bruxo a reviver cenários de eventos da sua vida e ter maior clareza nas suas decisões. Assim como a penseira, a região do hipocampo em nosso cérebro ajuda a transformar o que vivemos em memórias duradouras e toda vez que nos lembramos de episódios em nossas vidas, ele participa enquanto nós vemos as cenas em nossa mente. Culturalmente temos uma prática muito parecida em tradições espirituais, chamada meditação, que nos ajuda a observar pensamentos e lembranças sem nos prender a eles. |

- Cada card exibe: analogia (destaque), seta "→", conceito e o texto.

###### Seção 7: Palácio Mental (prévia)
**O que deve ser feito:**
- Título (h2): *"Palácio Mental"*.
- Texto:
  > É uma técnica milenar de memorização, você imagina um lugar que conhece bem e "guarda" cada informação importante em um cômodo. Você pode construir o seu castelo da memória para não esquecer o que realmente importa, utilizando da sua imaginação durante uma meditação ou com ferramentas de anotações. Surgiu na Grécia antiga, originalmente nomeada como método de loci, sendo usada para decorar discursos inteiros sem anotações. Hoje, o Palácio Mental pode ser usado para o aprendizado associativo, inspirado no condicionamento clássico estudado por Ivan Pavlov, onde você guarda uma imagem de algo consolidado na sua mente no mesmo cômodo ou gaveta que um conhecimento que deseja absorver, isso faz o cérebro usar a imagem como atalho para lembrar do elemento desejado.
- Botão **Entrar no palácio** (`palacio_mental.html`).

###### Seção 8: Neuronium Game (prévia)
**O que deve ser feito:**
- Título (h2): *"Neuronium Game"*.
- Texto:
  > Vença os duelos do dia a dia contra a ansiedade, a distração e a procrastinação utilizando feitiços de foco, constância e disciplina baseados em estratégias da neurociência. Aprenda como a neurociência comportamental pode reprogramar o seu cérebro para transformar a sua vida e mudar a lente pela qual você enxerga o mundo.
- Botão **Jogar**, com link provisório.

###### Seção 9: Dashboard (prévia)
**O que deve ser feito:**
- Título (h2): *"Dashboard"*.
- Texto: *"Em breve: acompanhe sua evolução no Neuronium em um só lugar."*

###### Rodapé
**O que deve ser feito:**
- Texto: *"Conteúdo educativo. Não substitui orientação profissional."*

##### 4.4 Páginas internas

**O que deve ser feito:**
- Aplicar o header pós-login em `minha_jornada.html`, `palacio_mental.html`, `meu_elo.html` e `praticas.html`, removendo o menu lateral.
- `meu_elo.html` e `praticas.html` não ganham link no header.
- Na `minha_jornada.html`, a linha do tempo deve continuar ocupando a altura da tela, agora descontando o header.
- Corrigir o texto "Mágia" para "Magia" na `minha_jornada.html`.

##### 4.5 Menu lateral

**O que deve ser feito:**
- O menu lateral existente passa a existir somente na futura tela do game, com as opções clicáveis: **Game**, **Dashboard** e **Voltar** (volta para a `inicio.html`).
- Manter os estilos do menu lateral no projeto para essa tela e remover apenas os estilos que nenhuma página usa.

---

#### 5. Regras

##### Regras de HTML e CSS
**O que deve ser feito:**
- Usar somente **HTML, CSS e JavaScript puro**, sem frameworks. A biblioteca **Font Awesome** deve ser mantida para os ícones.
- Escrever todo o conteúdo das seções de forma **estática no HTML**.
- Fazer a navegação com links `<a href="...">`.
- Escrever os estilos no **próprio arquivo CSS de cada página**.
- Reaproveitar as variáveis de cor já existentes, sem criar uma paleta nova.
- Não gerar imagens; usar apenas as imagens que já existem no projeto.

##### Regras de JavaScript
**O que deve ser feito:**
- Esta feature pode ter JavaScript, mas os elementos estáticos não devem ser carregados pelo script: eles devem existir no HTML assim que a página for carregada.
- Usar JavaScript somente para comportamento (ex.: logout e validação de sessão).
- Quando houver JS, usar: variáveis, funções, `if/else`, `&&`, `||`, `while`, `for`, vetores, JSON e `return` (quando necessário).
- Comentar o código de forma **didática e em português**, como se o autor tivesse escrito e estivesse explicando o próprio raciocínio.

##### Regras de conteúdo
**O que deve ser feito:**
- É permitido usar nomes da saga (personagens, escolas, feitiços e objetos).
- Evitar afirmações científicas exageradas, preferindo verbos como "participa", "ajuda", "está relacionado".
- Os textos das seções devem ser enviados em formato Markdown para aprovação antes de qualquer código ser gerado.

---

#### 6. Interface

**O que deve ser feito:**
- **Fonte:** Inter (a mesma já usada no projeto).
- **Estilo:** inspirado no Spotify desktop, com cards em degradê e bastante espaço interno, mas com a cor de fundo do Neuronium (`#f0e4d3`) prevalecendo.
- **Seções da inicio.html:**
  - Cada seção deve ter o tamanho de uma tela inteira, descontando o header, para que o usuário tenha uma melhor visualização dos itens dispostos na tela.
  - Sem bordas arredondadas.
  - Sem espaçamentos externos nas margens direita e esquerda.
  - Sem espaçamento externo entre as seções.
  - Sem espaço entre o header e a primeira seção.
- **Botões:**
  - Ao passar o mouse, um leve brilho feito com `transition: color 0.4s ease-in-out` (mudança de cor, sem brilho externo).
  - Ao clicar, um feedback tátil usando `transform` e `:active`, voltando ao normal ao soltar, para simular o pressionar de um botão físico.
  - Os botões do menu header (Entrar, Cadastrar, Jogar e Sair) não seguem essas regras: eles devem ficar estáticos.
- **Responsividade:**
  - Desktop: cards e colunas lado a lado.
  - Celular (até 768px): tudo em 1 coluna e botões com largura total.
- **Acessibilidade:**
  - Um único `h1` no conteúdo de cada página e `h2` em cada seção.
  - Tags semânticas: `header`/`nav`, `main`, `section`, `footer`.
  - Contraste legível entre texto e fundo.
  - Links e botões com texto descritivo.
- **Ordem das seções:** exatamente Boas-vindas → O universo de Harry Potter → O que é a neurociência → Minha Jornada → Da magia à ciência → A ciência por trás de cada feitiço → Palácio Mental → Neuronium Game → Dashboard → Rodapé.

---

#### 7. Critérios de aceitação

A feature está pronta quando:

- [ ] A `index.html` tem apenas o header pré-login (Neuronium, Início, Entrar e Cadastrar) e o hero com o banner `bg-hogwarts.png` e o h1 definido.
- [ ] O fundo da `index.html` e da `inicio.html` é `#f0e4d3`.
- [ ] A `inicio.html` tem o header pós-login, com os links das seções centralizados, Palácio Mental, Jogar e Sair.
- [ ] O item "A Conexão" leva à seção 5 (Da magia à ciência).
- [ ] O botão Sair faz o logout e volta para a `index.html`.
- [ ] As 9 seções e o rodapé aparecem na ordem definida, com os textos definidos.
- [ ] Cada seção ocupa uma tela inteira descontando o header, sem bordas arredondadas, sem margens laterais e sem espaço entre elas.
- [ ] Todo o conteúdo está escrito no HTML e aparece ao abrir a página, sem ser carregado por JavaScript.
- [ ] Os botões têm a transição de cor no hover e o efeito de pressionar no clique; os botões do header são estáticos.
- [ ] `minha_jornada.html`, `palacio_mental.html`, `meu_elo.html` e `praticas.html` usam o header pós-login, sem o menu lateral.
- [ ] Não há rolagem horizontal em nenhuma das páginas alteradas.
- [ ] O layout das seções funciona em 1 coluna no celular.
- [ ] O aviso de conteúdo educativo aparece somente no rodapé.

### Plano de implementação

#### 1. Instruções para o plano de implementação

- Antes de iniciar, levando a quantidade de tokens em consideração, avalie se faz sentido gerar um protótipo estático em HTML da index ou já realizar o prompt completo com essas alterações, para que eu defina os próximos passos.
- Considere a UX/UI.
- Antes de iniciar, classifique a implementação da feature em etapas, para que eu defina os próximos passos.
- Refaça a classificação da implementação da feature em etapas, considerando uma maior divisão por etapa, para que eu defina os próximos passos.
- A implementação deve contar a evolução por funcionalidade, com alterações de HTML e CSS graduais e juntas, em vez de separar HTML e CSS.
- Pode escrever os textos, mas antes de gerar qualquer código, me envie os textos das seções em formato md.
- Confirme qual será o plano de implementação para eu definir os próximos passos.
- Ao finalizar cada etapa, quero visualizar antes de seguir para a próxima.

---

#### 2. Plano final

**Forma de trabalho:**
- Não gerar protótipo: implementar direto, em etapas pequenas, cada uma servindo como protótipo de si mesma.
- Os textos das seções são aprovados em Markdown antes de qualquer código.
- Cada entrega traz HTML, CSS e, quando necessário, JS da mesma funcionalidade.
- Ao fim de cada etapa, a implementação para e aguarda a visualização no navegador antes de seguir.

##### Etapa 1: index.html pré-login
- Remover o conteúdo antigo da index e o vínculo com o `inicio.css`.
- Remover do header pré-login os itens que levam a páginas inexistentes ("O Neuronium" e "Sobre mim"), na index, no login e no cadastro.
- Adicionar o hero com o banner `bg-hogwarts.png` em tela inteira, descontando o header, e o h1 *"O poder do cérebro: a verdadeira magia que habita em nós"*.
- Aplicar o fundo `#f0e4d3` na index.
- Aplicar nos botões a transição de cor no hover e o efeito de pressionar no clique, mantendo os botões do header estáticos.

##### Etapa 2: Header pós-login na inicio.html
- Trocar o menu lateral pelo header pós-login, com o nome Neuronium e os links Universo Mágico, Neurociência, Jornada e A Conexão, centralizados.
- Adicionar o link do Palácio Mental e o botão Jogar (link provisório).
- Mover o logout para o botão Sair do header.

##### Etapa 3: Seções da inicio.html
- Limpar o conteúdo antigo e criar a base das seções em tela inteira, descontando o header.
- Adicionar, nesta ordem: Boas-vindas, O universo de Harry Potter, O que é a neurociência, Minha Jornada (prévia com linha do tempo reduzida), Da magia à ciência, A ciência por trás de cada feitiço, Palácio Mental (prévia), Neuronium Game (prévia) e Dashboard (prévia).
- Adicionar o rodapé com o aviso educativo.
- Conectar os links do header às seções, com rolagem suave.
- Ajustar a responsividade das seções.

##### Etapa 4: Migrar as páginas internas
- Aplicar o header pós-login na `minha_jornada.html` e na `palacio_mental.html`, ajustando a altura da linha do tempo para descontar o header e corrigindo "Mágia" para "Magia".
- Aplicar o header pós-login no `meu_elo.html` e nas `praticas.html`, sem link no header para essas páginas.
- Remover os estilos do menu lateral que nenhuma página usa, mantendo os estilos do menu lateral para a futura tela do game.

##### Etapa 5: Revisão final
- Testar em desktop e celular.
- Verificar contraste, sessão, logout, âncoras e o efeito dos botões.
- Corrigir o que aparecer nos testes.

**Fica para depois:** a responsividade do header, a tela do game com o menu lateral e o dashboard.

## Prompts de ajuste

### Prompt 2: Efeito dos botões

Antes de seguir para a etapa 2, ajuste o brilho dos botões, pois o efeito não deve ser um brilho externo, deve usar `transition: color 0.4s ease-in-out`, e ajuste essa regra para todos os botões para os quais planejamos um brilho.

Já no menu header, os botões de Entrar e Cadastrar não se aplicam a essa regra de brilho, nem à regra dos botões físicos: eles devem ficar estáticos.

Aplique esses ajustes e me mostre como ficou antes de continuarmos a etapa 2.

### Prompt 3: Header pós-login

Agora consigo visualizar a tela de início, mas faça os ajustes antes da etapa 3:

O botão Sair está com um pequeno bug de visualização no ícone, verifique.

No menu header, os itens clicáveis das páginas devem estar alinhados no centro do menu; atualmente eles estão mais para a esquerda, verifique.

O botão Jogar deve ter os ajustes CSS:

```css
#menu_principal .menu-item.jogar {
    background: var(--titulo-primaria-light);
    border: 1px solid #fefae6;
}
```

Após os ajustes, quero visualizar antes de seguir para a etapa 3.

### Prompt 4: Bordas e espaçamentos das seções

Quero que faça os ajustes em `inicio.html`:

As seções estão atualmente com bordas arredondadas, mas quero que remova as bordas arredondadas, remova os espaçamentos externos das margens direita e esquerda e remova o espaçamento externo entre os cards.

Faça os ajustes; quero visualizar antes de irmos para a etapa 4.

## Resultado

- A `index.html` ficou só com o header pré-login (Neuronium, Início, Entrar e Cadastrar) e o hero com o banner de Hogwarts em tela inteira.
- A `inicio.html` ganhou o header pós-login, com os links das seções centralizados, Palácio Mental, Jogar e Sair, e as 9 seções e o rodapé na ordem definida, cada uma ocupando uma tela inteira, de borda a borda.
- As páginas internas passaram a usar o header pós-login, sem o menu lateral.
- Ao fim de cada uma das 5 etapas, abri a página no navegador e só segui para a próxima depois de validar. Foi nessas conferências que identifiquei os ajustes do efeito dos botões, do header e das bordas, e também pequenos detalhes visuais que pedi para corrigir antes de avançar.

## O que aprendi

- Etapas pequenas e visualizáveis podem substituir um protótipo separado: cada etapa já funciona como protótipo de si mesma, e isso economiza tokens e retrabalho.
- Um brilho externo (como `box-shadow`) e uma transição de cor (`transition: color`) dão sensações bem diferentes. A transição de cor é mais sutil e combina mais com o visual do Neuronium.
- Com `transform` e `:active`, consigo dar ao botão um feedback de "pressionar", como um botão físico, que volta ao normal ao soltar.
- Escrever o conteúdo estático direto no HTML, e deixar o JavaScript só para comportamento (como logout e sessão), deixa a página mais simples, mais rápida de carregar e mais fácil de manter.
- Para uma seção ocupar a tela inteira sem ficar escondida atrás do header, a altura precisa descontar a altura do header.
- Um único `h1` por página, `h2` em cada seção e tags semânticas (`header`, `nav`, `main`, `section`, `footer`) organizam a página tanto para quem lê quanto para leitores de tela.
