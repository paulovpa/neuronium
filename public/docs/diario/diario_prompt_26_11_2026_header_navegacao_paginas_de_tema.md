# Diário de Prompt: Navegação pelas Páginas de Tema

**Data:** 26-11-2026 · **IA utilizada:** Claude · **Parte do site:** Header de todas as páginas pós-login e botões das seções da página início

---

## Contexto

Com as páginas Universo Mágico, Neurociência, Minha Jornada, A Conexão e Palácio Mental prontas, os links do header e os botões das seções da início ainda levavam às seções da própria início. Era hora de ligar tudo: cada item do header e cada botão deveria abrir a página do seu tema.

## Objetivo

- Fazer o header e os botões das seções da início levarem o usuário para a página própria de cada tema.
- Manter a seta do banner da início rolando até a seção Universo Mágico da própria início.

## Prompt 1: Especificação e plano de implementação

### Especificação da feature

#### 1. Contexto
Cada item do header pós-login (Universo Mágico, Neurociência, Jornada, A Conexão e Palácio Mental) agora tem uma página própria. Até então, os links do header e os botões das seções da `inicio.html` levavam às seções da própria início.

**O que deve ser feito neste tópico:** considerar as páginas `universo_magico.html`, `neurociencia.html`, `minha_jornada.html`, `a_conexao.html` e `palacio_mental.html`.

#### 2. Objetivo
Fazer o header e os botões das seções da início levarem o usuário para a página própria de cada tema.

**O que deve ser feito neste tópico:** atualizar os destinos dos links.

#### 3. Escopo
- Header de todas as páginas com header pós-login: `inicio`, `universo_magico`, `neurociencia`, `minha_jornada`, `a_conexao`, `palacio_mental`, `meu_elo` e `praticas`.
- Botões das seções da `inicio.html`.
- Fora do escopo: o botão Jogar e o botão do game, que continuam sem destino.

**O que deve ser feito neste tópico:** alterar apenas os `href` do header e dos botões das seções.

#### 4. Funcionalidades
- Header: Universo Mágico → `universo_magico.html`; Neurociência → `neurociencia.html`; Jornada → `minha_jornada.html`; A Conexão → `a_conexao.html`; Palácio Mental → `palacio_mental.html`.
- Botões da início: "Explore o universo mágico" → página Universo Mágico; "Explore o poder da neurociência" → página Neurociência; "Explorar a jornada" → página Minha Jornada; "Explore mais detalhes" (feitiços) → página A Conexão; "Entrar no palácio" → página Palácio Mental.

**O que deve ser feito neste tópico:** apontar cada link e botão para a página correspondente.

#### 5. Regras
- O header é igual em todas as páginas pós-login.
- A seta do banner da início continua levando à seção Universo Mágico da própria início.

**O que deve ser feito neste tópico:** aplicar os mesmos destinos em todos os headers, mantendo a seta do banner como está.

#### 6. Interface
Sem mudança visual: apenas os destinos dos links e dos botões mudam.

**O que deve ser feito neste tópico:** não alterar textos nem estilos.

#### 7. Critérios de aceitação
- Em qualquer página pós-login, cada item do header abre a página do seu tema.
- Cada botão das seções da início abre a página correspondente.
- A seta do banner da início continua rolando até a seção Universo Mágico da início.

**O que deve ser feito neste tópico:** clicar em cada link e botão e conferir o destino.

### Plano de implementação

#### Plano final, por etapas

1. **Links do header:** em todas as páginas com header pós-login, cada item passa a apontar para a página própria do seu tema.
2. **Botões da início:** os botões das seções da `inicio.html` passam a levar às páginas correspondentes, mantendo a seta do banner na seção Universo Mágico da início.

## Resultado

- Em todas as páginas pós-login, cada item do header passou a abrir a página do seu tema.
- Cada botão das seções da início passou a abrir a página correspondente, e a seta do banner continuou rolando até a seção Universo Mágico da início.
- Cliquei em cada link e em cada botão para conferir o destino antes de considerar a feature pronta.

## O que aprendi

- Como o header estava copiado em cada página, uma única mudança de destino precisou ser repetida em oito arquivos. Isso me mostrou o custo de ter o mesmo trecho duplicado e me levou, na feature seguinte, a reunir as regras do header em um `header.css` compartilhado.
- Nem todo link deve mudar junto: a seta do banner tem uma função diferente (rolar dentro da própria página) e por isso ficou de fora da alteração.
