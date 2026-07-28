# Plano de Implementação — canonical-data-boundary-account-balance

Estágio *document-first*: a "implementação" (`spec-impl`) produz o artefato autoritativo `canonical-data-boundary-spec.md`. As tarefas produzem e conferem esse documento, não código. Sem `(P)`: transição semântica→canônica é fase instável (`tasks-parallel-analysis.md`) → sequencial.

- [x] 1. Redigir a Seção 1 — Autoridade Upstream e Integridade da Fronteira
  - Citar o gate do estágio 4; reafirmar C1–C4; declarar a regra de derivação (`R-n`/`D-n`) e a ausência de vocabulário de transporte
  - _Requisitos: 1_

- [x] 2. Redigir a Seção 2 — Decisão do Modelo de Identidade (D-1)
  - `D-1` singleton / sem identificador de conta: decisão, racional (C1), consequências (estágios 6 e 8), nota de aplicabilidade institucional
  - _Requisitos: 2_

- [x] 3. Redigir a Seção 3 — Tipos Canônicos
  - `MonetaryValue` (não-negativo, 2 casas, máx 999999.99; de E-13) e `DebitOutcome` (discriminado Aceito/Rejeitado; de R-1), com restrições e fonte
  - _Requisitos: 3_

- [x] 4. Redigir a Seção 4 — Fronteiras Canônicas por Operação
  - Consulta/crédito/débito com entradas/saídas canônicas e mapeamento para a estrutura legada (âncoras)
  - _Requisitos: 4_

- [x] 5. Redigir a Seção 5 — Modelo de Resultado de Débito
  - Variantes Aceito (novo saldo) e Rejeitado (saldo inalterado) com guarda de R-1; nota de mapeamento para o estágio 6
  - _Requisitos: 5_

- [x] 6. Redigir a Seção 6 — Gate e Condição de Entrada do Estágio 6
  - Condições de completude (tipos, operações, variantes, `D-n`) + verificação de rastreabilidade a `R-n`/`D-n`
  - _Requisitos: 6_

- [x] 7. Conferir cada critério de aceitação (R1–R6); confirmar que cada elemento canônico traça a `R-n`/`D-n`
  - Verificação por inspeção; sem teste de software neste estágio
  - _Requisitos: 1, 2, 3, 4, 5, 6_
