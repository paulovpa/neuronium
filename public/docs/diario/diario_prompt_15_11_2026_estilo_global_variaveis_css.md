# Diário de Prompt: Variáveis de Cor do CSS Global

**Data:** 15-11-2026 · **IA utilizada:** Claude · **Parte do site:** Estilo global do site (`global.css` e `inicio.css`)

---

## Contexto

Enquanto eu ajustava o estilo das páginas, percebi que, ao alterar uma cor no CSS, a mudança não aparecia no navegador. Em vez de pedir a solução pronta, usei a IA para me ajudar a investigar o problema por partes: a cada resposta, eu testava a hipótese no meu código e voltava com o que tinha observado.

Os testes mostraram que a cor mudava quando eu alterava a propriedade diretamente, mas não quando eu alterava a variável. Com isso, eu mesmo encontrei a causa: o `inicio.css` repetia toda a paleta de variáveis do `global.css`.

## Objetivo

- Descobrir por que a alteração de cor não era aplicada no navegador.
- Centralizar a paleta de cores em um único arquivo, sem precisar atualizar dois arquivos a cada mudança.

## Prompts utilizados

### Prompt 1: Cor que não muda no navegador

Gostaria de entender por que, ao alterar uma cor no código CSS, a mudança não é refletida quando abro o site no navegador.

### Prompt 2: Propriedade direta × variável

Ao alterar diretamente a propriedade `color` do `body`, a mudança é aplicada normalmente. No entanto, quando altero o valor da variável CSS correspondente, a cor não é atualizada. Qual pode ser a causa desse comportamento?

### Prompt 3: Usar no inicio.css a variável do global.css

Identifiquei o problema: o arquivo `inicio.css` estava redefinindo as variáveis de cor, e a cor `#f1e6cc` estava declarada nele. Eu estava replicando no `inicio.css` toda a paleta de variáveis do `global.css`, o que me obrigaria a atualizar os dois arquivos a cada alteração de cor. Existe uma forma de utilizar, no `inicio.css`, uma variável definida no `global.css`?

## Resultado

- Identifiquei que a paleta duplicada no `inicio.css` sobrescrevia as variáveis do `global.css`, e por isso a cor nova nunca chegava na página.
- A paleta passou a ficar declarada somente no `global.css`. Os outros arquivos CSS apenas usam as variáveis com `var(--nome-da-variavel)`, desde que o `global.css` seja carregado na página.
- Esse padrão de "uma única paleta no `global.css`" virou regra para todas as features seguintes do Neuronium.

## O que aprendi

- Na cascata do CSS, quando a mesma variável é declarada duas vezes, vale a última declaração carregada. Por isso o `inicio.css` vencia o `global.css`.
- Uma variável declarada no `:root` de um arquivo fica disponível para qualquer outro CSS carregado na mesma página, sem precisar importar nem repetir.
- Duplicar a paleta cria duas fontes da verdade e abre espaço para esse tipo de erro.
- Isolar o problema (testar a propriedade direta e depois a variável) foi o que me levou à causa. Esse método de investigar por hipóteses passou a fazer parte da minha forma de depurar.
