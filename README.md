# Neuronium

Descubra a magia por trás da minha mente através da neurociência comportamental.

## Sobre o projeto

Neuronium é um site dinâmico que mistura **neurociência comportamental** com o **universo mágico de Harry Potter**.
A proposta é apresentar a minha própria jornada de autoconhecimento, de forma leve, visual e interativa, abordando como o cérebro cria, molda e transforma hábitos, utilizando elementos inspirados na minha saga favorita para entender como ambos os conceitos se conectaram e transformaram a minha forma de enxergar o mundo.

O que mudou a minha vida não precisa ficar só comigo: este projeto é um convite para que outras pessoas também descubram o poder de entender o próprio cérebro.

## O que tem no site

| Página | Conteúdo |
|---|---|
| **Início** | Apresentação do Neuronium, cadastro e login |
| **Universo Mágico** | Carrossel com os filmes da saga e curiosidades de cada um |
| **Neurociência** | Bilhões de neurônios, Ivan Pavlov e o condicionamento clássico, como a neurociência me ajudou (atividades físicas, estudos, relacionamentos, hábitos e música) e as pessoas que me inspiraram |
| **Minha Jornada** | Linha do tempo com os momentos que me trouxeram até aqui e os agradecimentos |
| **A Conexão** | Feitiços e artefatos da saga explicados pela neurociência (hábitos, regulação emocional, memória) e a contribuição do projeto para os ODS da ONU |
| **Palácio Mental** | O que é o método dos lugares e o passo a passo para criar o seu palácio mental |

### Mentalis Game

Um jogo de duelos por turnos em que o usuário enfrenta vilões do dia a dia, como a procrastinação, a insônia, a ansiedade e o perfeccionismo, usando feitiços baseados em estratégias da neurociência (foco, rotina de sono, respiração, pausas, autocompaixão e outras).
Cada vilão tem um poder e uma explicação de como ele age no cérebro, e cada feitiço tem custo e efeito em vida, magia e energia.

### Dashboard

Depois de jogar, o usuário acompanha a própria evolução:

- taxa de vitórias e pontos de experiência;
- ranking dos vilões mais enfrentados, com a dica do vilão mais difícil;
- feitiços mais usados;
- histórico de partidas;
- análise detalhada por vilão;
- filtros por período.

## Objetivos de Desenvolvimento Sustentável (ONU)

- **ODS 3 · Saúde e Bem-Estar (meta 3.4):** promove a saúde mental e o bem-estar por meio do Mentalis e do conteúdo sobre neurociência.
- **ODS 4 · Educação de Qualidade:** torna o conhecimento científico acessível e ensina técnicas de aprendizagem para a vida toda.

## Tecnologias

- **Front-end:** HTML, CSS e JavaScript, com Font Awesome e Chart.js
- **Back-end:** Node.js e Express
- **Banco de dados:** MySQL, com a biblioteca mysql2
- **Base do projeto:** modelo web-data-viz da São Paulo Tech School

## Estrutura de pastas

```
neuronium/
├── app.js                     # servidor Express e registro das rotas
├── public/                    # arquivos do site (páginas, estilos, scripts e imagens)
│   ├── css/
│   ├── js/                    # scripts de cadastro, login, sessão e carrossel dos filmes
│   ├── game/game.html         # tela e lógica dos duelos do Mentalis
│   ├── dashboard/             # dashboard geral, por vilão e histórico de partidas
│   ├── assets/                # imagens do site e do jogo
│   └── docs/diario/           # diários de prompts do desenvolvimento
└── src/
    ├── routes/                # usuarios, viloes, feiticos, partidas e dashboard
    ├── controllers/
    ├── models/
    └── database/
        ├── config.js          # conexão com o MySQL
        └── script-tabelas.sql # criação das tabelas, vilões e feitiços
```

## Banco de dados

| Tabela | O que guarda |
|---|---|
| `usuario` | dados de cadastro, nome do personagem e casa de Hogwarts |
| `vilao` | vilões do jogo, com poder, descrição, vida e dano |
| `feitico` | feitiços de ataque, utilidade e armadilha, com custos e efeitos |
| `vilaoFeitico` | quais feitiços aparecem contra cada vilão |
| `partida` | cada duelo jogado, com resultado, experiência e horários |
| `usoFeitico` | quantas vezes cada feitiço foi usado em cada partida |

## Como executar

1. Instale o [Node.js](https://nodejs.org/) e o [MySQL](https://dev.mysql.com/downloads/).
2. No MySQL, execute o arquivo `src/database/script-tabelas.sql` para criar o banco `neuronium` com as tabelas, os vilões e os feitiços.
3. Copie o arquivo `.env.example` para `.env.dev` e preencha com o seu usuário e senha do MySQL.
4. Instale as dependências e inicie o servidor:

   ```
   npm install
   npm start
   ```

5. Acesse `http://localhost:3333` no navegador.

Para usar o banco remoto (produção), crie o arquivo `.env` e troque o ambiente nas primeiras linhas do `app.js`.

## Documentação

A documentação completa do projeto (contexto, objetivo, justificativa, escopo, arquitetura, modelagem de dados e referências) está disponível em Word:

[Documentação do Projeto Individual — Neuronium](https://bandteccom-my.sharepoint.com/:w:/g/personal/paulo_araujo_sptech_school/cQo8siu5RP6mTZOgYq9lalu7EgUBoI65PnVTTMfCzLko3UUNUg)

## Aviso

Conteúdo educativo, que não substitui acompanhamento profissional de saúde.

## Autor

Paulo Araujo

Projeto Individual Acadêmico de 1º Semestre.

São Paulo Tech School | Análise e Desenvolvimento de Sistemas.
