# Plano de Implementação — canonical-data-boundary-payroll-processing

Estágio *document-first*: a "implementação" (`spec-impl`) produz o `canonical-data-boundary-spec.md`. Sem `(P)`: transição semântica→canônica é instável → sequencial.

- [x] 1. Redigir a Seção 1 — Autoridade e Integridade da Fronteira
  - Gate do estágio 4; C1–C4; regra de derivação (`R-n`/`D-n`); sem transporte
  - _Requisitos: 1_

- [x] 2. Redigir a Seção 2 — Decisões de Projeto
  - `D-1` validação na borda (faixas; difere do legado); `D-2` net exposto como observado
  - _Requisitos: 2_

- [x] 3. Redigir a Seção 3 — Tipos Canônicos
  - `MonetaryValue`, `PayrollInput`, `PayrollResult` com validades e fonte
  - _Requisitos: 3_

- [x] 4. Redigir a Seção 4 — Fronteira Canônica da Operação
  - `calcularFolha`: entradas/saídas + mapeamento legado; pré-condição de funcionário
  - _Requisitos: 4_

- [x] 5. Redigir a Seção 5 — Modelo de Resultado
  - Variantes success/employee_not_found/validation_error + nota de mapeamento p/ estágio 6
  - _Requisitos: 5_

- [x] 6. Redigir a Seção 6 — Gate e Condição de Entrada do Estágio 6
  - Completude (tipos, operação, variantes, `D-n`) + rastreabilidade
  - _Requisitos: 6_

- [x] 7. Conferir R1–R6; cada elemento traça a `R-n`/`D-n`
  - Verificação por inspeção
  - _Requisitos: 1, 2, 3, 4, 5, 6_
