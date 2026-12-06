# Exemplo de chaveamento eliminatório

Amostra independente inspirada em uma das funcionalidades do Kings Lêndeas. O exemplo recebe quatro equipes fictícias em ordem de classificação, monta as semifinais (1º × 4º e 2º × 3º) e leva as vencedoras à final. O resultado da final determina a campeã.

## Como executar

Na raiz do repositório, execute os comandos abaixo com Node.js 18 ou superior.

```sh
node exemplos/chaveamento/exemplo.mjs
node --test exemplos/chaveamento/chaveamento.test.mjs
```

O primeiro comando imprime as fases e a equipe campeã. O segundo verifica os cruzamentos, o avanço das equipes e a validação dos resultados. A amostra usa apenas os recursos nativos do Node.js e roda localmente.

- [Implementação do chaveamento](chaveamento.mjs)
- [Sequência de demonstração](exemplo.mjs)
- [Testes](chaveamento.test.mjs)
