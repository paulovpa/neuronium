# Diário de Prompt: Página Inicial Pública e Acesso Protegido

**Data:** 26-11-2026 · **IA utilizada:** Claude · **Parte do site:** Página index (antiga início), páginas de Login e Cadastro, header compartilhado e sessão das páginas de tema

---

## Contexto

Com cada tema em uma página própria, a página início deixou de precisar de login: ela passou a ser uma vitrine do Neuronium para qualquer visitante, e o login seria exigido só para entrar nas páginas de cada tema e no jogo.

Antes de implementar, pedi que a IA me explicasse como isso poderia ser feito e elaborasse um plano. A primeira proposta não correspondia ao que eu queria, então corrigi o entendimento em rodadas: expliquei como o header deveria se comportar com e sem login, quais páginas seriam protegidas e pedi que, depois do login, o usuário voltasse à página que tentou abrir. Em cada rodada, pedi que a IA me devolvesse o que tinha entendido, e só liberei a implementação quando o plano ficou alinhado.

## Objetivo

- Fazer da página início a primeira página do site, aberta para qualquer visitante.
- Exigir login apenas nas páginas de tema e no jogo, voltando à página pedida depois do login.
- Usar o mesmo header na página inicial, no login e no cadastro, com os botões de acordo com a sessão.

## Prompt 1: Especificação e plano de implementação

### Especificação da feature

#### 1. Contexto
O Neuronium tinha duas páginas de entrada: o `index.html`, página pré-login com um banner, e a `inicio.html`, página pós-login com todas as seções temáticas e o header pós-login. Cada item desse header (Universo Mágico, Neurociência, Jornada, A Conexão e Palácio Mental) já tem uma página própria. O `js/sessao.js` protege as páginas internas e redireciona para o login quem não está logado. O site é servido pelo Express a partir da pasta `public`, e o `index.html` é a página aberta ao acessar o site.

**O que deve ser feito neste tópico:** partir da estrutura atual de páginas, CSS e do `sessao.js`.

#### 2. Objetivo
Fazer da página início a primeira página do site, aberta para qualquer visitante, e exigir login apenas para entrar nas páginas dedicadas de cada tema, voltando à página pedida depois do login.

**O que deve ser feito neste tópico:** tornar a página inicial pública e manter as páginas de tema protegidas.

#### 3. Escopo
- Dentro do escopo: `index.html` (antiga `inicio.html`), `login.html`, `cadastro.html`, os headers das demais páginas, o CSS do header e da página inicial, o `autenticacao.css`, o `js/sessao.js` e o `js/login.js`.
- Remoção dos scripts sem uso `js/inicio.js` e `js/acesso.js`.
- Fora do escopo: a rota do servidor (`src/routes/index.js`), que não precisa ser alterada, e o menu lateral do dashboard e do jogo.

**O que deve ser feito neste tópico:** alterar apenas o necessário para a página inicial e o acesso às páginas.

#### 4. Funcionalidades
- **Página inicial:** o `index.html` antigo é apagado e a `inicio.html` é renomeada para `index.html`, passando a ser a primeira página ao acessar o site.
- **Header padrão:** a página inicial, o login e o cadastro usam o mesmo header que antes era exclusivo de quem estava logado, com os links das páginas de tema e o Jogar.
  - Sem login, o header mostra Entrar e Cadastrar.
  - Com login, mostra Sair.
  - No login, Entrar fica ativo; no cadastro, Cadastrar fica ativo.
- **Páginas protegidas:** Universo Mágico, Neurociência, Jornada, A Conexão e Palácio Mental exigem login e redirecionam para o login quem não está logado. O jogo segue a mesma regra: o botão Jogar aparece com e sem login, mas a página do jogo exige login.
- **Volta à página pedida:** depois de fazer login, o usuário é redirecionado à página que tentou abrir; sem página pedida, vai para a página inicial.

**O que deve ser feito neste tópico:** implementar a renomeação, o header padrão, a proteção das páginas e a volta à página pedida.

#### 5. Regras
- O CSS acompanha a renomeação: o CSS da página inicial passa a se chamar `index.css`, e as regras do header compartilhado ficam em `header.css`, carregado por todas as páginas que têm o header.
- As classes da página inicial seguem o novo nome (`pagina-index`, `main.index`).
- Todos os links, redirecionamentos e comentários que citavam `inicio.html` ou `inicio.css` são atualizados.
- As páginas públicas (index, login e cadastro) não redirecionam; as demais páginas continuam protegidas pelo `sessao.js`.
- O dashboard e o jogo mantêm o menu lateral como está.
- Scripts sem uso (`inicio.js` e `acesso.js`) são apagados, junto com qualquer referência a eles em outros arquivos.
- A rota do servidor não é alterada.

**O que deve ser feito neste tópico:** aplicar essas regras em todos os arquivos afetados.

#### 6. Interface
- Header no topo de index, login e cadastro: nome Neuronium à esquerda, links das páginas de tema no centro e, à direita, Jogar com Entrar/Cadastrar (visitante) ou Sair (logado).
- O conteúdo da página inicial é o mesmo da antiga página início.
- No celular, o login e o cadastro mantêm o header compacto, com o nome à esquerda e os botões à direita.
- As páginas do dashboard e do jogo continuam com o menu lateral.

**O que deve ser feito neste tópico:** garantir o mesmo header nas três páginas públicas e o menu lateral no dashboard e no jogo.

#### 7. Critérios de aceitação
- Acessar o site abre a página que antes era a início, sem exigir login.
- Sem login, o header da página inicial, do login e do cadastro mostra Entrar e Cadastrar, e não mostra Sair.
- Com login, o header mostra Sair, que apaga a sessão e volta para a página inicial.
- Sem login, abrir qualquer página de tema leva ao login; depois de entrar, o usuário volta para a página pedida.
- Não existe mais `inicio.html`, `inicio.css`, `inicio.js` nem `acesso.js`, e nenhum arquivo aponta para eles.
- O dashboard continua com o menu lateral e funcionando como antes.

**O que deve ser feito neste tópico:** testar cada critério no navegador, com e sem login.

### Plano de implementação

#### Instruções para o plano

##### Pedido inicial

Agora o `inicio.html` será a primeira página ao acessar o site, e estas páginas exigirão que o usuário esteja logado, redirecionando para o login caso não esteja. Diga-me como pode ser feito e elabore um plano de implementação para que eu defina os próximos passos:

- Universo Mágico
- Neurociência
- Jornada
- A Conexão
- Palácio Mental

##### Correções do plano

- Eu quero manter o mesmo menu header que hoje é exclusivo de logados como padrão para a página inicial (exceto no jogo e na dashboard, que mantêm o menu lateral como está), independentemente de estar logado ou não, pois agora somente para entrar em cada página dedicada é exigido que o usuário esteja logado. A diferença é que, na página inicial, o menu header sem login não vai ter Sair, e sim Entrar e Cadastrar. O Jogar pode ser mantido para pré-login e pós-login, mas, para o usuário acessar o jogo, é exigido login, assim como nas páginas dedicadas.
- Após logar, o usuário deve ser redirecionado para a página que pediu.
- As páginas `login.html` e `cadastro.html` devem ter o mesmo header da página inicial.

Responda-me com esses pontos ajustados para eu ver se você entendeu e para definir os próximos passos.

##### Confirmação do plano

Pode iniciar o plano de implementação, dividido em etapas.

#### Plano final, por etapas

1. **Renomear a página inicial e reorganizar o CSS:**
   - O `index.html` antigo é apagado e a `inicio.html` passa a ser o `index.html`.
   - O `index.css` antigo vira `header.css`, só com as regras do header, e o `inicio.css` vira o novo `index.css`, com as classes `pagina-index` e `main.index`.
   - As páginas com header passam a carregar o `header.css`, o dashboard aponta para o novo `index.css`, e todos os links, redirecionamentos e comentários deixam de citar `inicio`.
2. **Remover os scripts sem uso:** o `inicio.js` (com a sua tag na página inicial) e o `acesso.js` são apagados.
3. **Header padrão nas páginas públicas:**
   - A página inicial, o login e o cadastro passam a usar o mesmo header, com Entrar e Cadastrar para visitantes e Sair para quem está logado.
   - Essas três páginas são marcadas como públicas, e o `sessao.js` não as redireciona.
   - O `autenticacao.css` é adaptado ao novo header no celular.
4. **Voltar à página pedida depois do login:** o `sessao.js` guarda a página que o visitante tentou abrir antes de mandá-lo ao login, e o `login.js` o leva de volta a ela depois de autenticar, ou à página inicial quando não houver página guardada.
5. **Testes:**
   - Sem login: a página inicial abre com Entrar e Cadastrar, e as páginas de tema levam ao login e depois voltam à página pedida.
   - Com login: o header mostra Sair, que volta à página inicial.
   - O dashboard mantém o menu lateral.

## Resultado

- A página início passou a ser a `index.html`, a primeira página ao acessar o site, aberta sem login.
- A página inicial, o login e o cadastro passaram a usar o mesmo header: Entrar e Cadastrar para visitantes e Sair para quem está logado, com o item da página atual em destaque.
- As páginas de tema e o jogo continuam protegidas e, depois do login, o usuário volta à página que tentou abrir.
- As regras do header foram reunidas em um `header.css` compartilhado, e o dashboard e o jogo mantiveram o menu lateral.
- Testei no navegador os cenários com e sem login, incluindo o retorno à página pedida e o funcionamento do dashboard.

## O que aprendi

- Proteger páginas não precisa ser "tudo ou nada": o script de sessão pode ter uma lista de páginas públicas e redirecionar só nas demais.
- Para voltar à página pedida depois do login, basta guardar o endereço dela antes de redirecionar para o login e usar esse endereço depois de autenticar, com a página inicial como destino padrão.
- Um mesmo header pode atender visitantes e usuários logados, mostrando ou escondendo os botões de acordo com a sessão.
- Um `header.css` compartilhado resolve a duplicação que percebi na feature de navegação: agora uma mudança no header é feita em um único lugar.
- O Express já abre o `index.html` da pasta `public` por padrão, por isso a rota do servidor não precisou ser alterada. Entender isso antes evitou uma mudança desnecessária.
- Corrigir o entendimento da IA antes de implementar custa muito menos do que corrigir o código depois.
