# Diário de Prompt: Página Universo Mágico

**Data:** 26-11-2026 · **IA utilizada:** Claude · **Parte do site:** Página Universo Mágico (`universo_magico.html` e `universo_magico.css`)

---

## Contexto

Até aqui, todos os temas do Neuronium viviam como seções da página início. Decidi dar a cada item do header uma página própria, começando pelo Universo Mágico. Eu mesmo criei a `universo_magico.html` copiando a `inicio.html`, com a seção Universo Mágico e o header pós-login.

Ao abrir a página, percebi uma faixa branca à esquerda do conteúdo e que os estilos da página dependiam do `inicio.css` e do `index.css`. Usei a IA para entender de onde vinha a faixa e para separar o CSS da página, mas a decisão de deixar cada página com a sua própria folha de estilo foi minha, pensando na organização do projeto daqui para frente.

## Objetivo

- Transformar a seção Universo Mágico numa página própria, sem a faixa branca à esquerda.
- Deixar a página independente, carregando só o `global.css` e o seu próprio CSS.

## Prompt 1: Especificação e plano de implementação

### Especificação da feature

#### 1. Contexto
O Neuronium tem uma página `inicio.html` (pós-login) com várias seções temáticas, entre elas a seção "Universo Mágico". A página `universo_magico.html` foi criada a partir de uma cópia da `inicio.html`, levando a seção Universo Mágico e o header pós-login. Os estilos dessa seção e do header estavam espalhados entre `inicio.css` e `index.css`, e o `global.css` ainda reserva uma margem à esquerda para o antigo menu lateral.

**O que deve ser feito neste tópico:** partir da `universo_magico.html` já criada, considerando que os estilos dela vêm hoje do `inicio.css` e do `index.css`.

#### 2. Objetivo
Transformar a seção Universo Mágico numa página própria, com nomes de classe e folha de estilo independentes da página início, e sem a faixa vazia à esquerda.

**O que deve ser feito neste tópico:** deixar a `universo_magico.html` funcionando sozinha, só com `global.css` e o seu próprio CSS.

#### 3. Escopo
- Dentro do escopo: `public/universo_magico.html` e o novo `public/css/universo_magico.css`.
- Fora do escopo: alterar `inicio.css`, `index.css`, `global.css` ou a `inicio.html`.

**O que deve ser feito neste tópico:** mexer apenas nos dois arquivos da página Universo Mágico.

#### 4. Funcionalidades
- Página com o header pós-login e a seção Universo Mágico (rótulo, título, dois parágrafos, botão e quadro do Harry).
- O item "Universo Mágico" do header aparece como ativo e leva à própria página (`universo_magico.html`).
- A seção ocupa a tela inteira, de borda a borda, logo abaixo do header.

**O que deve ser feito neste tópico:** montar a página com o header e a seção, e marcar o item do header como ativo.

#### 5. Regras
- As classes da página usam o nome "universo", não "inicio": `<body class="pagina-universo">` e `<main class="universo">`.
- Todas as regras que a página usa e que vinham do `inicio.css` e do `index.css` são copiadas para o `universo_magico.css`.
- A página não referencia `inicio.css` nem `index.css`; carrega apenas Font Awesome, `global.css` e `universo_magico.css`.
- O `main.universo` zera a margem esquerda reservada no `global.css` para o menu lateral.
- O CSS inclui as regras do item ativo do header (`.menu-item.active`).
- O HTML fica bem formado (toda `div` aberta é fechada).
- A seta do banner da `inicio.html` continua levando à seção `#universo` da própria página início.

**O que deve ser feito neste tópico:** criar o `universo_magico.css` com as regras copiadas, trocar as classes e remover os links de `inicio.css` e `index.css`.

#### 6. Interface
- Header pós-login fixo no topo: nome Neuronium à esquerda, links no centro (Universo Mágico ativo) e Jogar/Sair à direita.
- Seção em tela cheia com fundo em degradê roxo-escuro (`tom-roxo`), texto à esquerda e quadro à direita.
- Em tablet (até 1024px) o quadro desce para baixo do texto; no celular (até 768px) o padding diminui e o botão ocupa a largura toda.
- Fundo da página na cor da marca (`--fundo-primario`), sem a imagem de fundo do `global.css`.

**O que deve ser feito neste tópico:** garantir que a página tenha o mesmo visual da seção na início, sem a coluna branca à esquerda.

#### 7. Critérios de aceitação
- Não há faixa branca à esquerda do conteúdo.
- A página não carrega `inicio.css` nem `index.css` e mantém header e seção estilizados.
- `body` e `main` usam as classes `pagina-universo` e `universo`.
- O item "Universo Mágico" do header aparece ativo e aponta para `universo_magico.html`.
- A `div.secao-conteudo` está fechada antes do `</section>`.
- A seta do banner da início continua rolando até a seção `#universo` da início.

**O que deve ser feito neste tópico:** conferir cada critério na página aberta no navegador.

### Plano de implementação

#### Plano final, por etapas

1. **Remover a faixa à esquerda:** a página passa a usar classes próprias no `body` e no `main` (`pagina-universo` e `universo`), com regras que tiram a margem do antigo menu lateral e aplicam o fundo da marca.
2. **CSS próprio da página:** é criado o `universo_magico.css` com as regras da seção que vinham do `inicio.css` (seção, tom roxo, rótulo, título, parágrafo, botão, duas colunas, rolagem suave e versões para tablet e celular); a página deixa de carregar o `inicio.css`.
3. **Header independente:** as regras do header pós-login que vinham do `index.css`, incluindo a altura do header e o item ativo, são copiadas para o `universo_magico.css`; a página deixa de carregar o `index.css`.
4. **Item ativo no header:** "Universo Mágico" é marcado como ativo e passa a apontar para `universo_magico.html`.
5. **Correção do HTML:** é fechada a `div.secao-conteudo` que estava aberta.

## Prompts de ajuste

### Prompt 2: Regras vindas do inicio.css

Copie todas as regras utilizadas em `universo_magico.html` que são originadas do `inicio.css` para o `universo_magico.css`, e remova a referência (link) do `inicio.css` em `universo_magico.html`.

### Prompt 3: Regras vindas do index.css

Faça o mesmo para as regras que são originadas do `index.css`: copie para o `universo_magico.css` e remova a referência (link) do `index.css` em `universo_magico.html`.

## Resultado

- A faixa branca à esquerda sumiu: a página passou a ter classes próprias no `body` e no `main`, que zeram a margem do antigo menu lateral.
- Foi criado o `universo_magico.css` com todas as regras da seção e do header, e a página deixou de carregar o `inicio.css` e o `index.css`.
- O item Universo Mágico aparece como ativo no header, e a seta do banner da início continua levando à seção da própria início.
- Conferi cada critério com a página aberta no navegador. Esta página virou o modelo das próximas páginas de tema.

## O que aprendi

- A faixa branca vinha de uma margem que o `global.css` reservava para o antigo menu lateral. Uma regra global esquecida pode afetar páginas que nem usam aquele elemento.
- Dar classes próprias ao `body` e ao `main` de cada página permite ajustar só aquela página, sem efeitos colaterais nas outras.
- Uma página com o seu próprio CSS fica mais fácil de manter: quando altero algo nela, sei exatamente qual arquivo abrir e que nenhuma outra página será afetada.
