# Diário de Prompt: Página Neurociência

**Data:** 26-11-2026 · **IA utilizada:** Claude · **Parte do site:** Página Neurociência (`neurociencia.html` e `neurociencia.css`)

---

## Contexto

Depois do Universo Mágico, criei a `neurociencia.html` seguindo o mesmo caminho: parti da página Universo Mágico e trouxe a seção de neurociência da início. Essa seção tem dois blocos: "Bilhões de neurônios se conversam e criam quem você é" e o bloco sobre Ivan Pavlov e o condicionamento clássico.

Pedi que a IA verificasse e ajustasse a formatação da página com o mesmo padrão de CSS independente. A partir daí, fui analisando cada resultado no navegador e decidindo o próximo ajuste: a cor de fundo, a posição do quadro de Pavlov e a separação dos blocos em seções, testando inclusive uma variação de cor para a seção de Pavlov.

## Objetivo

- Ter uma página Neurociência própria, bem formatada e com CSS independente.
- Separar os dois blocos de conteúdo em seções, para manipular cada um de forma independente.

## Prompt 1: Especificação e plano de implementação

### Especificação da feature

#### 1. Contexto
A página `neurociencia.html` foi criada a partir da página Universo Mágico, com a seção de neurociência copiada da `inicio.html`. Essa seção reúne o bloco "Bilhões de neurônios se conversam e criam quem você é" (imagem do cérebro, título e texto sobre o cérebro no dia a dia) e o bloco sobre Ivan Pavlov e o condicionamento clássico.

**O que deve ser feito neste tópico:** partir da `neurociencia.html` já criada e da seção de neurociência da início.

#### 2. Objetivo
Ter uma página Neurociência própria, bem formatada, com CSS independente, em que os dois blocos de conteúdo fiquem em seções separadas para serem manipulados de forma independente.

**O que deve ser feito neste tópico:** deixar a página formatada e organizada em duas seções.

#### 3. Escopo
- Dentro do escopo: `public/neurociencia.html` e o novo `public/css/neurociencia.css`.
- Fora do escopo: alterar a seção de neurociência da `inicio.html` e o CSS de outras páginas.

**O que deve ser feito neste tópico:** mexer apenas nos dois arquivos da página Neurociência.

#### 4. Funcionalidades
- Header pós-login com o item "Neurociência" ativo, apontando para `neurociencia.html`.
- Seção `secao-neuronios`: imagem do cérebro à esquerda; à direita, o rótulo "Neurociência", o título e o card com o texto sobre o cérebro no dia a dia.
- Seção `secao-pavlov`: card com o título "Ivan Pavlov e o Condicionamento Clássico", o parágrafo e o selo "Década de 1890 · Ivan Pavlov · Condicionamento clássico" à esquerda, e o quadro de Ivan Pavlov à direita.

**O que deve ser feito neste tópico:** montar o header e as duas seções com esse conteúdo.

#### 5. Regras
- A página carrega apenas Font Awesome, `global.css` e `neurociencia.css`, com classes próprias (`pagina-neurociencia` e `neurociencia`).
- A ordem dos blocos no HTML é a mesma do navegador: primeiro o bloco dos neurônios (parágrafo 1), depois o de Pavlov (parágrafo 2).
- A seção dos neurônios tem o mesmo fundo da página Universo Mágico, para combinar com o header.
- A seção não tem a linha decorativa no topo.
- A seção de Pavlov usa a cor `--fundo-primario` do `global.css`, e as cores dos seus elementos (título, parágrafo e selo) são adaptadas para continuarem legíveis no fundo claro.
- Os ids das seções são `secao-neuronios` e `secao-pavlov`, e as regras do CSS usam esses ids.
- Os comentários do HTML ficam fechados corretamente, sem texto solto aparecendo na página.

**O que deve ser feito neste tópico:** aplicar essas regras no HTML e no `neurociencia.css`.

#### 6. Interface
- Seção dos neurônios em tela cheia, fundo escuro em degradê igual ao do Universo Mágico, imagem e texto lado a lado.
- Seção de Pavlov em tela cheia, fundo bege da marca, texto e selo à esquerda e o quadro à direita.
- Em tablet, imagem e texto da seção dos neurônios ficam um embaixo do outro; no celular, o quadro de Pavlov desce para baixo do texto.

**O que deve ser feito neste tópico:** garantir esse visual em desktop, tablet e celular.

#### 7. Critérios de aceitação
- O título da aba é "Neurociência | Neuronium" e a página carrega só os CSS previstos.
- Não aparece texto de comentário solto na página.
- O fundo da seção dos neurônios emenda com o header, sem linha no topo.
- O bloco de Pavlov vem depois do bloco dos neurônios, tanto no HTML quanto no navegador.
- O quadro de Pavlov fica à direita do parágrafo e do selo.
- Cada bloco está na sua própria `<section>`, com os ids `secao-neuronios` e `secao-pavlov`.
- A seção de Pavlov tem fundo `--fundo-primario` e textos legíveis.

**O que deve ser feito neste tópico:** conferir cada critério na página aberta no navegador.

### Plano de implementação

#### Plano final, por etapas

1. **Formatação e CSS próprio:** é criado o `neurociencia.css` com o header, a base das seções e as regras da seção de neurociência que vinham do `inicio.css`; a página passa a carregar só esse CSS e o `global.css`, ganha título e classes próprias, o item "Neurociência" fica ativo e os comentários quebrados são corrigidos.
2. **Fundo e topo da seção:** a seção passa a usar o mesmo fundo da página Universo Mágico e perde a linha decorativa do topo.
3. **Ordem dos blocos:** o bloco de Pavlov passa a vir depois do bloco dos neurônios, no HTML e no navegador.
4. **Quadro de Pavlov:** o texto e o selo ficam agrupados à esquerda e o quadro de Ivan Pavlov à direita.
5. **Duas seções:** os dois blocos são separados em duas `<section>` independentes.
6. **Fundo claro em Pavlov:** a seção de Pavlov recebe o fundo `--fundo-primario`, com as cores dos elementos adaptadas.
7. **Ids das seções:** as seções passam a se chamar `secao-neuronios` e `secao-pavlov`, no HTML e no CSS.

## Prompts de ajuste

### Prompt 2: Cor de fundo igual à do Universo Mágico

A cor do background deve seguir a cor do background de `universo_magico.html`, para combinar com o menu header. Ajuste.

### Prompt 3: Ordem dos blocos

Os blocos estão em ordens diferentes no HTML e no navegador. A ordem deve ser a mesma nos dois: primeiro o bloco dos neurônios (parágrafo 1) e depois o bloco de Pavlov (parágrafo 2). Ajuste.

### Prompt 4: Quadro de Pavlov à direita

Quero que a imagem de Ivan Pavlov fique à direita do parágrafo e do selo "Década de 1890 · Ivan Pavlov · Condicionamento clássico".

### Prompt 5: Uma seção para cada bloco

Observei que os dois blocos (neurônios e Pavlov) estão numa seção só, e isso está me limitando. Quero deixar cada um em uma seção, para melhor manipulação. Ajuste.

### Prompt 6: Fundo claro na seção Pavlov

Agora vamos testar algo: quero que a seção de Pavlov tenha a cor `--fundo-primario` do `global.css`. Faça esse ajuste e adapte as cores dos elementos da seção para corresponder ao ajuste de cor.

## Resultado

- A página passou a carregar só o `global.css` e o `neurociencia.css`, com título, classes próprias e o item Neurociência ativo no header.
- A seção dos neurônios ficou com o mesmo fundo do Universo Mágico, emendando com o header.
- O bloco de Pavlov ficou depois do bloco dos neurônios no HTML e no navegador, com o quadro à direita do texto e do selo.
- Cada bloco ganhou a sua própria seção (`secao-neuronios` e `secao-pavlov`), e a seção de Pavlov ficou com o fundo bege da marca e os textos adaptados para continuarem legíveis.
- Validei cada ajuste no navegador antes de pedir o próximo.

## O que aprendi

- A ordem dos elementos no HTML deve ser a mesma que aparece na tela: isso evita confusão na manutenção e mantém a leitura correta para leitores de tela.
- Separar conteúdos diferentes em seções diferentes me dá liberdade para mudar o fundo, o layout ou a posição de um bloco sem afetar o outro.
- Ao trocar a cor de fundo de uma seção, não basta mudar o fundo: as cores dos textos e dos detalhes precisam ser adaptadas para manter o contraste.
- Um comentário HTML mal fechado faz o texto aparecer na página. Vale conferir os comentários quando aparece um texto "solto" na tela.
