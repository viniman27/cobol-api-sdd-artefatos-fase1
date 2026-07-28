# Plano de Implementação — api-contract-account-balance

Estágio de contrato: a "implementação" (`spec-impl`) produz o artefato autoritativo `api-contract-spec.md` **e** o documento `openapi.yaml`. Sem `(P)`: transição canônica→contrato é fase instável (`tasks-parallel-analysis.md`) → sequencial.

- [x] 1. Redigir a Seção 1 — Autoridade Upstream e Integridade do Contrato
  - Citar o gate do estágio 5; herdar `D-1`; declarar a regra de derivação e o formato OpenAPI
  - _Requisitos: 1_

- [x] 2. Redigir a Seção 2 — Superfície de Operações
  - `D-2`: `GET /balance`, `POST /balance/credit`, `POST /balance/debit`; recurso singleton, sem account-id
  - _Requisitos: 2_

- [x] 3. Redigir a Seção 3 — Esquemas de Tipos
  - `MonetaryValue` (≥0, 2 casas, máx 999999.99); `DebitOutcome` (discriminado); `ValidationError`
  - _Requisitos: 3_

- [x] 4. Redigir a Seção 4 — Contratos por Operação
  - Comportamento em EARS por operação (consulta/crédito/débito aceito/rejeitado/validação)
  - _Requisitos: 4_

- [x] 5. Redigir a Seção 5 — Estratégia de Erros
  - `D-3`: rejeição de débito = 200 (`DebitOutcome`); validação = 400; tabela de categorias
  - _Requisitos: 5_

- [x] 6. Produzir o documento `openapi.yaml`
  - Materializar rotas, esquemas e respostas das Seções 2–5 em OpenAPI consistente
  - _Requisitos: 2, 3, 4, 5_

- [x] 7. Redigir a Seção 6 (matriz de rastreabilidade + gate) e conferir R1–R6
  - Matriz contrato↔canônico/`R-n`/`D-n`; condição de entrada do estágio 7; verificação por inspeção
  - _Requisitos: 1, 6_
