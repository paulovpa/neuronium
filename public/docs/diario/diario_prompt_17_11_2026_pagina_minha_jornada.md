# Diário de Prompt: Linha do Tempo da Minha Jornada

**Data:** 17-11-2026 · **IA utilizada:** Claude · **Parte do site:** Página Minha Jornada (`minha_jornada.html` e `minha_jornada.css`)

---

## Contexto

A página Minha Jornada conta os eventos da minha vida que me fizeram gostar de Harry Potter. Eu queria uma linha do tempo central, com os eventos alternando entre a esquerda e a direita e aparecendo conforme a rolagem da tela.

Esta foi a primeira feature em que escrevi o pedido como uma especificação estruturada, dividida em contexto, objetivo, escopo, funcionalidades, regras de negócio, interface e critérios de aceitação. Comparado ao pedido livre que fiz no protótipo, eu já sabia exatamente o que queria e como iria validar.

Também limitei as tecnologias e os comandos ao que eu estava aprendendo nas aulas (HTML, CSS e JavaScript puro, com `if/else`, `for`, `while`, vetores e funções), para que eu conseguisse entender e explicar cada parte do código.

## Objetivo

- Criar uma linha do tempo com 10 eventos, em cards alternados ao redor de uma linha central.
- Navegar pelos eventos com o scroll do mouse e com botões de seta, mostrando 2 eventos por tela no desktop e 1 no celular.
- Manter o mesmo comportamento em 1920x1080, 1280x720 e no celular.

## Prompt 1: Especificação

### Especificação da feature

#### 1. Contexto

Estou desenvolvendo o site do meu projeto individual com temática de Harry Potter.

Na página minha_jornada.html eu vou adicionar uma linha do tempo de eventos que aconteceram na minha vida que me fizeram gostar de Harry Potter, essa linha do tempo irá mostrar os eventos conforme eu scrollar a tela. Use minha_jornada.css para incluir o estilo dessa feature.

A linha do tempo deve seguir uma linha contínua central e mostrar 2 cards de eventos na tela, cada card deve estar em um lado da tela, um a esquerda da linha e outro a direita, os cards devem estar em sequência na vertical, um card nunca deve estar na mesma direção horizontal que o outro.

#### 2. Objetivo

A linha do tempo deve mostrar os eventos em uma sequência, e deve conter 10 cards no total. 

#### 3. Escopo

Delimitações do que será desenvolvido nesta versão.

- **Dentro do escopo:** A linha central deve estar no centro da tela do inicio ao fim, com um espaçamento nas extremidades verticais. Cada card deve ter um título h2, subtitulo h3 e um campo de paragrafo para eu inserir meu texto, os textos devem ser exemplos demonstrativos. No lado “vazio” do outro lado da linha central, ao lado de cada card deve haver um outro card vinculado reservado para uma imagem.   
    
- **Fora do escopo:** Não deve ter imagens geradas automaticamente, não deve ter mais de 2 card-jornada e 2 card-jornada-imagem por visualização da tela.

#### 4. Funcionalidades

Deve ter um botão-descer com icone minimalista de circulo com uma seta para baixo dentro na parte inferior central da tela que tem a função de rolar a tela automaticamente para os próximos 2 card-jornada e 2 card-jornada-imagem da linha do tempo.  
Ao chegar no final da tela, o botão pode sumir, e surgir outro botão no mesmo lugar que seja um botão com icone minimalista de circulo com uma seta para cima dentro na parte inferior central da tela que tem a função de rolar a tela para cima com o mesmo comportamento do botão-descer só que para subir a tela sequencialmente. 

#### 5. Regras de negócio

Não utilize nenhuma tecnologia além de Javascript, HTML e CSS. Não é obrigatório usar todos, mas você está limitado a usar somente validações com if, else e else if, estrutura de repetições com while e for, lista de vetores, criação de variaveis locais e globais com let e var, criação de funções no script, innerHTML, é permitido uso tags como: div, a, p, h1 até h6, img, span, br, button, input, select, label, main, link, ul, li, nav, i, script, section, aside, title, html, meta, head. Use esses itens somente se necessário para criar o código. 

#### 6. Interface

Ambos cards devem ter bordas arredondadas de 20px. Todo card onde estará o título e textos devem ter a class “card-jornada” e cor principal #1C2B40, e todo card onde estará a imagem devem ter a class “card-jornada-imagem” e a imagem deve preencher 100% do card e ter bordas arredondadas na mesma proporçao. Para cada card, a linha central deve ter um círculo dourado na lateral do card, semelhante ao “pomo de ouro” de Harry Potter.  
O usuário irá visualizar a tela com 2 card-jornada e 2 card-jornada-imagem, clicar no botão de seta, a tela deve rolar e ir para os próximos dois cards logo abaixo, e assim sequencialmente até o usuário chegar no final da tela.  
Deve ter a mesma proporção de visualização nas resoluções 1920x1080 e 1280x720 com o mesmo comportamento das funcionalidades.  
Mantenha a toda a visualização responsiva para dispositivos celulares também, onde a linha vai para a esquerda, a imagem fica em cima, o texto embaixo e aparece 1 evento por tela. 

Considere organização das telas, formulários, botões, filtros, mensagens e identidade visual sempre que houver.

#### 7. Critérios de aceitação

- Critério de aceitação 1: o botão de seta para baixo está funcionando e rolando a tela conforme solicitado. O botão de seta para cima está funcionando e rolando a tela conforme solicitado.  
- Critério de aceitação 2: a tela mostra 2 card-jornada, cada um com 1 card-jornada-imagem ao lado.  
- Critério de aceitação 3: O rolar da tela funciona com scroll do mouse e com o botão de seta. A rolagem deve encaixar em cada par de eventos com scroll-snap no css.
## Resultado

- A linha do tempo foi implementada na `minha_jornada.html`, com a linha central, os cards `card-jornada` e `card-jornada-imagem` alternados e o círculo dourado inspirado no pomo de ouro em cada evento.
- O botão de seta para baixo leva aos próximos 2 eventos e, no final, dá lugar ao botão de seta para cima. A rolagem encaixa em cada par de eventos com `scroll-snap`.
- Conferi cada critério de aceitação no navegador, nas duas resoluções e no celular, antes de considerar a feature pronta.
- Os marcos desta linha do tempo foram reaproveitados depois na prévia da Minha Jornada na página início.

## O que aprendi

- O `scroll-snap` do CSS faz a rolagem "encaixar" em cada bloco sem precisar de JavaScript para isso. O script ficou só para os botões de seta.
- Escrever os critérios de aceitação antes de implementar me deu uma lista objetiva do que testar. Eu sabia quando a feature estava pronta.
- Limitar o código ao que eu já conhecia deixou a solução mais simples e totalmente compreensível para mim.
