# Diário de Prompt: Vilões e Feitiços do Mentalis

**Data:** 28-11-2026 · **IA utilizada:** Claude · **Parte do site:** Jogo Mentalis (conteúdo e pontuação dos vilões e feitiços)

---

## Contexto

O Mentalis é o jogo do Neuronium: o herói enfrenta vilões que representam problemas de saúde mental, autoconhecimento e hábitos, usando feitiços inspirados em práticas reais da neurociência, numa batalha por turnos.

O conteúdo do jogo é meu: criei os nomes dos vilões e dos feitiços, as inspirações na saga, as descrições de neurociência e os diálogos. Usei a IA como copiloto na parte matemática: definir a pontuação de vilões e feitiços e testar se cada batalha era equilibrada.

Antes de gerar qualquer valor, pedi que a IA analisasse se eu tinha deixado lacunas na solicitação, e decidi cada uma delas. Também pedi a garantia de que todos os vilões pudessem ser vencidos e de que todos pudessem derrotar o herói. Durante a análise dos resultados, revisei se cada feitiço fazia sentido com a vida real e pedi ajustes onde o tema ou os valores não me convenciam.

## Objetivo

- Ter 10 vilões, cada um com 3 feitiços, prontos para o jogo, dos quais 5 serão escolhidos.
- Garantir que cada feitiço faça sentido com o vilão e com a vida real, e que o jogador precise ler o diálogo e escolher bem os feitiços para vencer.
- Garantir que todos os vilões possam ser vencidos e que todos possam derrotar o herói.

## Prompt 1: Especificação e plano de implementação

### Especificação da feature

#### 1. Contexto

O **Mentalis** é o jogo do site Neuronium. Nele, o herói enfrenta vilões que representam problemas de saúde mental, autoconhecimento e hábitos, usando feitiços inspirados em práticas reais baseadas na neurociência. A batalha é por turnos: o herói escolhe um feitiço, e depois o vilão ataca.

No MVP, ao entrar na fase, o sistema sorteia um vilão com `Math.random`. Junto com o vilão vêm o diálogo dele e os 3 feitiços compatíveis com ele. Por exemplo: se o vilão é a procrastinação, o diálogo fala de procrastinação e os feitiços servem para combatê-la.

Eu enviei os nomes dos vilões, os nomes dos feitiços, as descrições de neurociência e os diálogos. A IA ajudou com a pontuação (valores, requisitos, vida e ataque dos vilões) e com os testes de cenário de cada vilão.

**O que deve ser feito neste tópico:**
- Usar os nomes, as descrições e os diálogos enviados por mim como conteúdo do jogo.
- Definir a pontuação de cada vilão e de cada feitiço com base nesse conteúdo.
- Testar os cenários de batalha de cada vilão com a pontuação definida.

---

#### 2. Objetivo

Ter 10 vilões, cada um com 3 feitiços, prontos para o jogo, de forma que:
- cada feitiço faça sentido com o vilão e com a vida real;
- o jogador precise ler o diálogo e escolher bem os feitiços para vencer;
- todos os vilões possam ser vencidos e todos possam derrotar o herói.

Dos 10 vilões, serão escolhidos 5 para o jogo.

**O que deve ser feito neste tópico:**
- Entregar os 10 vilões com os seus 3 feitiços, a pontuação e os textos.
- Garantir que nenhum vilão seja impossível de vencer ou fácil a ponto de a escolha dos feitiços não importar.

---

#### 3. Escopo

**Dentro do escopo:**
- 10 vilões com nome, inspiração na saga, tema, poder, vida, ataque, descrição de neurociência e diálogo.
- 27 feitiços com tipo, valores, requisitos e descrição.
- As regras de combate que definem a pontuação.
- Os testes de cenário de cada vilão.

**Fora do escopo:**
- Estrutura do banco de dados e scripts.
- Mapa, seleção de fases e nome do personagem dentro do diálogo.
- Regra de pontos de experiência da partida.
- Imagens dos vilões e dos feitiços.

**O que deve ser feito neste tópico:**
- Entregar apenas o conteúdo e a pontuação dos vilões e feitiços.

---

#### 4. Funcionalidades

**Tipos de feitiço:**
- **FU (feitiço de utilidade):** não causa dano no inimigo. Recupera algum atributo do herói.
- **FA (feitiço de ataque):** causa 50 de dano no inimigo.
- **FAM (feitiço armadilha):** causa dano em algum atributo do próprio herói. Representa os momentos da vida real em que a gente se autossabota.

**Exemplos que usei como base:**
- **Meditus (FU):** custa 25 de energia, porque na vida real é preciso gastar certa energia para trocar de estado mental, mas recupera 50 de magia, porque melhora o foco e reforça o estado de bem-estar.
- **Cafeinus (FU):** custa 25 de magia, porque todo feitiço que não recupera magia custa magia, e recupera 50 de energia, porque o café dá energia na vida real.
- **Scrollum (FAM):** consome energia e não causa dano.
- **Micrus Tarefus (FA):** consome 25 de energia e 25 de magia.

**Composição dos feitiços de cada vilão (3 por vilão):**
- Pelo menos 1 FA, para o jogador poder vencer. Pode ter mais de um, se fizer sentido com o vilão.
- Pelo menos 1 FU, que recupere algum atributo de acordo com o vilão. Pode ter mais de um, se fizer sentido.
- No máximo 1 FAM, opcional, apenas se fizer sentido com o vilão.
- Todos os feitiços devem fazer sentido com o vilão.

**O mesmo hábito em contextos diferentes:**
- O **Cafeinus** é FU contra o sedentarismo (o café antes do exercício ajuda a levantar).
- O **Cafeinus Noturnus** é FAM contra a privação de sono (o café à noite dá energia agora e rouba o sono).

**O que deve ser feito neste tópico:**
- Classificar cada feitiço como FA, FU ou FAM.
- Montar os 3 feitiços de cada vilão seguindo a composição acima.

---

#### 5. Regras

**Atributos do herói:**
- O herói começa toda partida com 100 de HP, 100 de magia e 100 de energia.
- Nenhum atributo passa de 100.
- A magia é uma analogia ao foco.

**Feitiços:**
- Todo feitiço de ataque causa 50 de dano no vilão.
- Todo feitiço que não recupera magia custa pelo menos 25 de magia.
- Os valores são positivos (o herói ganha) ou negativos (o herói gasta).
- O requisito de cada feitiço é igual ao que ele gasta: o feitiço só pode ser usado se o herói tiver o que vai gastar.
- Toda armadilha tem um ganho pequeno, que a torna tentadora, e um custo maior.
- O mesmo feitiço pode ser usado várias vezes na partida.
- Um feitiço pode aparecer em mais de um vilão, sempre com os mesmos valores.

**Vilões:**
- A vida do vilão é de 100 ou 150.
- O ataque do vilão causa 25 ou 50 de dano, dependendo do vilão, em um ou mais atributos do herói.
- O vilão ataca depois de todo turno do herói, inclusive quando o herói usa um feitiço de utilidade.

**Fim da partida:**
- Vitória: a vida do vilão chega a 0.
- Derrota: o HP do herói chega a 0, ou nenhum dos 3 feitiços pode ser usado por falta de atributos.

**O que deve ser feito neste tópico:**
- Aplicar essas regras na pontuação de todos os vilões e feitiços.

---

#### 6. Interface

- O vilão fala primeiro, numa caixa de diálogo. O diálogo dá a pista do feitiço certo e, às vezes, uma isca para a armadilha.
- O diálogo não usa o nome do jogador.
- Durante a luta, os botões mostram o nome, a imagem e o requisito do feitiço. Os valores e as descrições ficam escondidos, para o jogador decidir pelo diálogo.
- Depois da partida, um card pop-up mostra a descrição do vilão e as descrições dos feitiços, para o jogador entender por que ganhou ou perdeu.

**O que deve ser feito neste tópico:**
- Usar a descrição de neurociência do vilão e as descrições dos feitiços no card pop-up do fim da partida.
- Mostrar só o requisito nos botões durante a luta.

---

#### 7. Critérios de aceitação

Cada vilão deve passar nos testes de cenário, que testam todas as sequências possíveis de feitiços:

1. **Pode ser vencido:** existe pelo menos uma sequência de feitiços que vence.
2. **Vence sem a armadilha:** existe pelo menos uma vitória sem usar o FAM.
3. **Só atacar perde:** usar apenas os feitiços de ataque leva à derrota, o que obriga o uso do FU no momento certo.
4. **Sem ciclo infinito:** a partida sempre termina.

**Resultado dos testes:**

| Vilão | Sequências vencedoras | Armadilha no 1º turno | Exemplo de vitória |
|---|---|---|---|
| Mr. Depois | 2 de 29 | 0 de 7 vencem | Micrus Tarefus › Micrus Tarefus › Organizus Ambientus › Micrus Tarefus |
| Madrugante | 4 de 60 | 0 de 14 vencem | Ritualis Noturnus › Ritualis Noturnus › Cochilus Breve › Ritualis Noturnus |
| Sussurrador | 2 de 43 | 0 de 9 vencem | Respirus Profundus › Respirus Profundus › Meditus › Respirus Profundus |
| Dopamino | 9 de 21 | 1 de 5 vence | Pomodorus Focus › Silencius Notificatus › Pomodorus Focus |
| Burnaldo | 3 de 17 | 0 de 4 vencem | Limitus Saudavel › Pausa Restaurativa › Limitus Saudavel |
| O Impostor | 2 de 21 | 0 de 2 vencem | Autocompassius › Autocompassius › Diarium Conquistas › Autocompassius |
| Empedrado | 2 de 29 | 0 de 7 vencem | Movimentus Corporis › Movimentus Corporis › Cafeinus › Movimentus Corporis |
| Dama Solitária | 2 de 29 | 0 de 7 vencem | Conexus Amicus › Conexus Amicus › Gratitudinis › Conexus Amicus |
| Perfecta | 16 de 49 | sem armadilha | Feitus Perfeitus › Feitus Perfeitus › Meditus › Feitus Perfeitus |
| Senhor Branco | 3 de 22 | 0 de 4 vencem | Palacium Mentis › Quietus Mentis › Palacium Mentis |

**O que deve ser feito neste tópico:**
- Considerar a feature pronta quando os 10 vilões passarem nos 4 critérios.

---

#### Conteúdo final

##### Vilões

| # | Vilão | Tema | Inspiração | Poder | Vida | Ataque por turno |
|---|---|---|---|---|---|---|
| 1 | Mr. Depois | Procrastinação | Pirraça | Depois Eu Faço | 150 | −25 Magia |
| 2 | Madrugante | Privação de sono | Vira-Tempo | Madrugada Sem Fim | 150 | −25 Energia |
| 3 | Sussurrador | Ansiedade | Dementador | E Se Der Tudo Errado? | 150 | −25 HP e −25 Magia |
| 4 | Dopamino | Mensagens não lidas e scroll infinito | Berrador | Plim! | 100 | −25 Magia |
| 5 | Burnaldo | Burnout | Fogomaldito | Só Mais Essa Entrega | 100 | −50 Energia |
| 6 | O Impostor | Síndrome do impostor | Bicho-papão | Você Não Merece Estar Aqui | 150 | −25 HP e −25 Magia |
| 7 | Empedrado | Sedentarismo | Petrificus Totalus | Fica Mais Um Pouco | 150 | −25 Energia |
| 8 | Dama Solitária | Solidão | Azkaban | Ninguém Se Importa | 150 | −25 HP e −25 Magia |
| 9 | Perfecta | Perfeccionismo | Espelho de Ojesed | Ainda Não Está Bom | 150 | −25 Magia |
| 10 | Senhor Branco | Esquecimento | Obliviate | Branco Total | 100 | −25 HP, −25 Magia e −25 Energia |

##### Descrições e diálogos dos vilões

| Vilão | Descrição (neurociência) | Diálogo |
|---|---|---|
| Mr. Depois | Diante de uma tarefa difícil, o cérebro prefere a recompensa imediata. Adiar alivia na hora, mas aumenta a ansiedade depois. | "Essa tarefa é grande demais pra hoje... Que tal só mais um vídeo? Amanhã você começa." |
| Madrugante | Dormir mal prejudica a atenção, as decisões e a memória. Compensar o cansaço com café à noite só prolonga o ciclo. | "Você não dormiu. Sem rotina, sem descanso... Que tal outro café para aguentar mais uma madrugada?" |
| Sussurrador | Na ansiedade, a amígdala dispara o alarme do corpo: o coração acelera e a respiração encurta. Respirar devagar ajuda a desligá-lo. | "Seu coração acelera, sua respiração encurta... E se tudo der errado? Pense nisso. Pense de novo." |
| Dopamino | Notificações e feeds liberam dopamina na expectativa de algo novo. Por isso é difícil parar de rolar a tela, e cada interrupção quebra a atenção. | "PLIM! 37 mensagens não lidas... E se uma for importante? Abre só uma. Depois rola só mais um pouquinho..." |
| Burnaldo | O estresse constante mantém o cortisol alto até o corpo e a mente se esgotarem. Sem pausas e sem limites, o burnout chega. | "Já está cansado? Nem pense em parar. Aceite mais esse trabalho, só mais essa hora..." |
| O Impostor | O cérebro dá mais peso às falhas do que aos acertos. Comparar-se com os outros faz duvidar até das conquistas reais. | "Todos aqui são mais talentosos que você. Cedo ou tarde vão descobrir que você é uma fraude." |
| Empedrado | O exercício libera endorfinas e melhora o humor. Ficar parado reduz a disposição e torna cada vez mais difícil levantar. | "Pra que levantar? Você está sem energia nenhuma... Fique no sofá, só mais um episódio." |
| Dama Solitária | Conexões sociais liberam ocitocina e reduzem o estresse. O isolamento faz parecer que ninguém se importa e afeta a saúde. | "Ninguém vai responder. Fique aqui, sozinho, onde é seguro. Pra que incomodar seus amigos?" |
| Perfecta | O medo de errar é tratado pelo cérebro como ameaça. A busca pelo impecável leva a refazer, adiar e nem começar. | "Ainda não está perfeito. Refaça. De novo. Se não for impecável, nem comece." |
| Senhor Branco | A memória se fixa com o sono e as revisões. Estudar um pouco ao longo dos dias reforça o caminho neural que seu cérebro faz até as informações. | "Na hora da prova, tudo vai sumir da sua mente. Obliviate!" |

##### Feitiços

**Efeito** é o que muda no herói (+ ganha, − gasta). **Requisito** é o mínimo que o herói precisa ter para usar o feitiço.

| Feitiço | Tipo | Efeito (HP / Magia / Energia) | Dano no vilão | Requisito (HP / Magia / Energia) | Descrição |
|---|---|---|---|---|---|
| Micrus Tarefus | FA | 0 / −25 / −25 | 50 | 0 / 25 / 25 | Dividir a tarefa em passos pequenos gera pequenas vitórias e a dopamina para continuar. |
| Organizus Ambientus | FU | 0 / +50 / −25 | 0 | 0 / 0 / 25 | Tirar as distrações do ambiente libera o cérebro para focar. |
| Scrollum Infinitus | FAM | +25 / −50 / −25 | 0 | 0 / 50 / 25 | Rolar o feed dá prazer imediato, mas cada vídeo rouba foco e energia. |
| Ritualis Noturnus | FA | 0 / −25 / −25 | 50 | 0 / 25 / 25 | Dormir e acordar no mesmo horário, sem telas antes de deitar, regula o relógio biológico. |
| Cochilus Breve | FU | 0 / −25 / +50 | 0 | 0 / 25 / 0 | Um cochilo de até 20 minutos recupera o alerta sem atrapalhar o sono da noite. |
| Cafeinus Noturnus | FAM | −50 / −25 / +50 | 0 | 50 / 25 / 0 | A cafeína age por horas no corpo: à noite, dá energia agora e rouba o sono de depois. |
| Respirus Profundus | FA | 0 / −25 / 0 | 50 | 0 / 25 / 0 | A respiração lenta e profunda ativa o nervo vago e acalma a resposta de alerta do corpo. |
| Meditus | FU | 0 / +50 / −25 | 0 | 0 / 0 / 25 | Meditar exige esforço para mudar de estado, mas fortalece o foco e o bem-estar. |
| Ruminatio | FAM | 0 / +25 / −50 | 0 | 0 / 0 / 50 | Repensar o problema várias vezes dá sensação de controle, mas esgota a energia sem resolver nada. |
| Pomodorus Focus | FA | 0 / −50 / 0 | 50 | 0 / 50 / 0 | Blocos de 25 minutos de foco total, deixando as mensagens só para o intervalo. |
| Silencius Notificatus | FU | 0 / +50 / −25 | 0 | 0 / 0 / 25 | Silenciar as notificações corta o ciclo de expectativa e devolve o foco. |
| Limitus Saudavel | FA | 0 / −25 / −50 | 50 | 0 / 25 / 50 | Dizer não e impor limites custa energia na hora, mas apaga o fogo do esgotamento. |
| Pausa Restaurativa | FU | 0 / −25 / +100 | 0 | 0 / 25 / 0 | Um descanso real, sem trabalho e sem culpa, recupera toda a energia. |
| Multitarefus | FAM | +25 / −50 / 0 | 0 | 0 / 50 / 0 | Fazer tudo ao mesmo tempo dá sensação de dar conta, mas o cérebro só alterna tarefas e o foco se esgota. |
| Autocompassius | FA | 0 / −25 / −25 | 50 | 0 / 25 / 25 | Falar consigo mesmo como falaria com um amigo reduz a autocrítica e a sensação de ameaça. |
| Diarium Conquistas | FU | 0 / +50 / −25 | 0 | 0 / 0 / 25 | Registrar o que você já conquistou equilibra a tendência do cérebro de lembrar mais das falhas. |
| Comparatio | FAM | −50 / +25 / 0 | 0 | 50 / 0 / 0 | Comparar-se aos outros motiva por um instante, mas fere a autoestima. |
| Movimentus Corporis | FA | 0 / −25 / −25 | 50 | 0 / 25 / 25 | A atividade física libera endorfinas e BDNF, que melhoram o humor e a disposição. |
| Cafeinus | FU | −25 / −25 / +50 | 0 | 25 / 25 / 0 | Um café antes do exercício dá energia para começar, mas acelera o corpo: use com moderação. |
| Maratonus Sofá | FAM | +25 / −25 / −50 | 0 | 0 / 25 / 50 | Maratonar séries dá conforto agora, mas o corpo parado fica cada vez mais sem energia. |
| Conexus Amicus | FA | 0 / −25 / −25 | 50 | 0 / 25 / 25 | Conversar com alguém de confiança libera ocitocina e reduz o estresse. |
| Gratitudinis | FU | 0 / +50 / −25 | 0 | 0 / 0 / 25 | Anotar pelo que você é grato desloca a atenção para o que é positivo. |
| Reclusus | FAM | 0 / −50 / +25 | 0 | 0 / 50 / 0 | Se isolar poupa a energia de interagir, mas aprofunda a tristeza. |
| Feitus Perfeitus | FA | 0 / −25 / −25 | 50 | 0 / 25 / 25 | Feito é melhor que perfeito: entregar algo bom já vence a paralisia. |
| Palacium Mentis | FA | 0 / −50 / 0 | 50 | 0 / 50 / 0 | Associar o conteúdo a lugares conhecidos (método de loci) torna a memória mais forte. |
| Quietus Mentis | FU | 0 / +50 / +25 | 0 | 0 / 0 / 0 | Alguns minutos de olhos fechados, sem estímulos, depois de estudar ajudam o cérebro a fixar o que aprendeu. |
| Decoreba de Véspera | FAM | +25 / −25 / −50 | 0 | 0 / 25 / 50 | Estudar tudo na véspera dá sensação de preparo, mas sem sono e revisão a memória não se fixa. |

##### Feitiços de cada vilão

| Vilão | FA | FU | FAM |
|---|---|---|---|
| Mr. Depois | Micrus Tarefus | Organizus Ambientus | Scrollum Infinitus |
| Madrugante | Ritualis Noturnus | Cochilus Breve | Cafeinus Noturnus |
| Sussurrador | Respirus Profundus | Meditus | Ruminatio |
| Dopamino | Pomodorus Focus | Silencius Notificatus | Scrollum Infinitus |
| Burnaldo | Limitus Saudavel | Pausa Restaurativa | Multitarefus |
| O Impostor | Autocompassius | Diarium Conquistas | Comparatio |
| Empedrado | Movimentus Corporis | Cafeinus | Maratonus Sofá |
| Dama Solitária | Conexus Amicus | Gratitudinis | Reclusus |
| Perfecta | Feitus Perfeitus e Micrus Tarefus | Meditus | — |
| Senhor Branco | Palacium Mentis | Quietus Mentis | Decoreba de Véspera |

### Plano de implementação

#### 1. Instruções para o plano

**Pedido 1: estruturar os vilões e os feitiços**
> Me ajude a estruturar os vilões, os feitiços e seus valores de HP, magia e energia. Os feitiços que aparecem para o usuário devem combater o vilão sorteado, e cada feitiço tem seu custo e seu dano baseados no benefício que tem na vida real.

**Pedido 2: analisar lacunas antes de gerar**
> Antes de gerar os vilões e feitiços, analise para ver se eu deixei alguma lacuna na solicitação e me diga, para eu definir os próximos passos.

**Pedido 3: garantir vitória e derrota possíveis**
> Antes de gerar os 10 vilões, me diga se todos poderão ser vencidos e se todos poderão levar o herói à derrota.

---

#### 2. Plano final

**Forma de trabalho:** antes de definir qualquer valor, levantar as lacunas da solicitação e fechar as regras de combate. Depois, montar os vilões e os feitiços e validar cada vilão com testes de cenário que percorrem todas as sequências possíveis de feitiços. Só apresentar um vilão depois que ele passar em todos os critérios.

##### Etapa 1: Levantamento de lacunas e regras de combate
**Entregas:**
- Lista das lacunas da solicitação, cada uma com uma sugestão, para eu aprovar.
- Regras fechadas:
  - atributos iniciais do herói (100/100/100) e limite de 100;
  - vida do vilão (100 ou 150);
  - reuso de feitiços;
  - ataque do vilão depois de todo turno;
  - condições de derrota;
  - regra de custo mínimo de magia;
  - requisito igual ao custo;
  - armadilha com ganho pequeno e custo maior;
  - valores escondidos durante a luta;
  - feitiços compartilhados entre vilões.

##### Etapa 2: Critérios de validação
**Entregas:**
- Os critérios que todo vilão precisa cumprir:
  - pode ser vencido;
  - vence sem a armadilha;
  - só atacar perde;
  - sem ciclo infinito.

##### Etapa 3: Testes de cenário
**Entregas:**
- Um simulador de batalha que aplica as regras da etapa 1 e testa todas as sequências possíveis de feitiços de cada vilão.
- Para cada vilão:
  - quantas sequências vencem;
  - o que acontece ao usar só os feitiços de ataque;
  - o que acontece ao usar a armadilha no 1º turno;
  - a vitória mais curta.

##### Etapa 4: Pontuação dos vilões e feitiços
**Entregas:**
- Para cada vilão: vida e ataque (valor e atributos atingidos).
- Para cada feitiço: tipo, valores, dano e requisitos.
- Ajuste dos valores que falharam nos testes, rodando os testes de novo até os 10 vilões passarem.

##### Etapa 5: Consolidação do conteúdo
**Entregas:**
- Tabela final dos 10 vilões: tema, inspiração, poder, vida, ataque, descrição de neurociência e diálogo.
- Tabela final dos 27 feitiços: tipo, valores, requisitos e descrição.
- Os 3 feitiços de cada vilão.
- Os textos que vão no card pop-up do fim da partida.

---

#### 3. O que ficou para depois

- Escolher os 5 vilões finais entre os 10.
- Definir a regra de pontos de experiência da partida.
- Criar as imagens dos vilões e dos feitiços.
- Decidir se o nome do personagem vai aparecer junto do diálogo.

## Prompts de ajuste

### Prompt 2: Cafeinus como feitiço de utilidade

O Cafeinus Noturnus é legal, mas eu esperava que tivesse outro feitiço chamado Cafeinus em algum momento, que ajudasse a repor a energia, mesmo que o custo fosse −25 de dano.

### Prompt 3: Tema do Dopamino e armadilha Scrollum Infinitus

Quero que reformule o contexto do vilão 4 (Dopamino): será sobre mensagens não lidas e deve incluir o scroll infinito. Seu FAM será o Scrollum Infinitus no lugar do Multitarefus, e os custos e requisitos serão mantidos para não exigir novos cálculos.

Veja se o contexto do feitiço Multitarefus se encaixa em outro vilão, mas eu irei decidir se irá substituir ou não.

### Prompt 4: Scrollum Infinitus padronizado e Multitarefus no Burnaldo

É possível deixar o feitiço padronizado com o nome Scrollum Infinitus? Teria que ver a questão dos valores e requisitos em cada cenário para não ter lacunas.

O Multitarefus deve substituir o Hora Extra Infinita.

Verifique, para que eu defina os próximos passos.

### Prompt 5: Valores finais do Scrollum Infinitus

Pode usar +25 de HP, −50 de magia e −25 de energia no Scrollum Infinitus, pois considero que ele tira energia também.

## Resultado

- Fechei os 10 vilões com tema, inspiração, poder, vida, ataque, descrição de neurociência e diálogo, e os 27 feitiços com tipo, valores, requisitos e descrição.
- Os 10 vilões passaram nos 4 critérios dos testes de cenário: podem ser vencidos, vencem sem a armadilha, perdem quando o jogador só ataca e a partida sempre termina.
- O Cafeinus entrou como feitiço de utilidade contra o sedentarismo, o Dopamino ganhou o tema de mensagens não lidas e scroll infinito, o Scrollum Infinitus ficou padronizado com os mesmos valores em todos os vilões e o Multitarefus passou para o Burnaldo.
- Revisei cada vilão e cada feitiço antes de aprovar, e deixei para depois a escolha dos 5 vilões finais, a regra de pontos de experiência e as imagens.

## O que aprendi

- Equilibrar um jogo não é questão de intuição: simular todas as sequências possíveis de feitiços mostra, com números, se um vilão é impossível ou fácil demais.
- O critério "só atacar perde" é o que obriga o jogador a pensar, porque o feitiço de utilidade precisa ser usado no momento certo.
- Uma boa armadilha tem um ganho pequeno, que a torna tentadora, e um custo maior, exatamente como a autossabotagem na vida real.
- O mesmo hábito pode ajudar ou atrapalhar dependendo do contexto: o café antes do exercício (Cafeinus) é útil, e o café à noite (Cafeinus Noturnus) é uma armadilha.
- Padronizar um feitiço que aparece em mais de um vilão exige conferir os valores em cada cenário, porque a mesma mudança pode equilibrar uma batalha e desequilibrar outra.
