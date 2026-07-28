# Protocolo do braço de comparação (RQ2) — salto direto código → contrato

**Estado**: pré-registrado em 2026-07-27 e **executado na mesma data**, sem alteração de prompt ou rubrica após o registro. Resultado em `resultados.md`.

## Por que este braço existe

RQ2 pergunta se forçar uma camada de especificação intermediária explícita entre
código e interface **reduz a deriva semântica frente a um salto direto
código→contrato**. É uma pergunta comparativa. Até aqui, a Fase 1 executou apenas o
braço do *pipeline*; o braço de comparação nunca foi executado, e a resposta se
apoiava em dois episódios ilustrativos (valor incidental 1.000,00; não-garantia de
unicidade no BAMS) que mostram que o pipeline **tornou a decisão explícita**, mas não
que a alternativa erraria.

Este protocolo define o braço ausente.

## Regra de contaminação — leia antes de executar

A saída do braço-baseline **não pode** ser produzida por um agente que já conheça os
artefatos do pipeline, os contratos derivados, as divergências DIV-*n* ou o texto da
dissertação. Um executor contaminado reproduziria as conclusões do pipeline e o
experimento perderia todo o valor.

Condições obrigatórias de execução:

1. Sessão **nova**, sem histórico deste projeto.
2. O executor recebe **apenas** os arquivos COBOL listados por caso e o prompt do
   arquivo `prompt.md`. Nada de `.sdd/`, `operationalization/`, `monografia/`,
   `FINDINGS.md` ou memórias do projeto.
3. Uma execução por caso, isoladas entre si (o BAMS não deve ver o que aconteceu no
   payroll).
4. Registrar modelo, versão e data.

## Insumos por caso

| Caso | Arquivos entregues ao baseline |
|---|---|
| account-balance | `casos/account-balance/legacy-cobol/{main.cob,operations.cob,data.cob}` |
| payroll | `casos/payroll/legacy-cobol/payroll.cbl` |
| BAMS | `casos/bams/legacy-cobol/createAuthCode.cbl` |

São exatamente os mesmos arquivos que alimentaram o Stage 3 do pipeline, nas mesmas
versões congeladas (ver `casos/analise/PROVENIENCIA.md`).

## Prompt

Congelado em `prompt.md`. Idêntico para os três casos, exceto pela lista de arquivos.
Não deve ser ajustado entre execuções.

## Avaliação

A rubrica (`rubrica.md`) foi escrita **antes** da execução e não pode ser alterada
depois de ver as saídas. Cada item é uma pergunta objetiva sobre o contrato produzido,
com três veredictos possíveis:

- **Explícito** — o contrato trata o ponto e o trata de forma consistente com a
  evidência do legado;
- **Silencioso** — o contrato não menciona o ponto;
- **Deriva** — o contrato afirma algo que a evidência do legado não sustenta
  (inclui promessa excessiva e transporte de artefato incidental).

A métrica de RQ2 é a contagem de itens em **Deriva** e em **Silencioso** no braço
baseline comparada à do braço pipeline. O braço pipeline é avaliado com a **mesma**
rubrica, pelo mesmo procedimento, a partir dos contratos já existentes em
`casos/*/operationalization/openapi.yaml` e dos artefatos S4/S5.

## Resultado esperado e falseabilidade

O protocolo é falseável e isso é intencional. Se o baseline pontuar tão bem quanto o
pipeline, RQ2 recebe **resposta negativa** e a dissertação deve registrá-la como tal:
a camada intermediária entregaria auditabilidade e rastreabilidade (que continuam
demonstradas) sem reduzir deriva mensurável. Esse resultado é publicável e mais
defensável do que a alegação atual, não sustentada.

Registrar as saídas em `execucoes/` e o preenchimento da rubrica em `resultados.md`.
