# Plano de Implementação — api-contract-payroll-processing

Estágio de contrato: a "implementação" (`spec-impl`) produz o `api-contract-spec.md` **e** o `openapi.yaml`. Sem `(P)`: transição canônica→contrato instável → sequencial.

- [x] 1. Redigir a Seção 1 — Autoridade e Integridade do Contrato
  - Gate do estágio 5; `D-1`/`D-2`; formato OpenAPI
  - _Requisitos: 1_

- [x] 2. Redigir a Seção 2 — Superfície de Operação
  - `POST /payroll/calculations` (`D-3`)
  - _Requisitos: 2_

- [x] 3. Redigir a Seção 3 — Esquemas de Tipos
  - `MonetaryValue`, `PayrollInput`, `PayrollResult`, `ValidationError`, `EmployeeNotFound`
  - _Requisitos: 3_

- [x] 4. Redigir a Seção 4 — Contrato de Comportamento (EARS)
  - Sucesso 200; funcionário inexistente 404; validação 400; net observado (`D-2`)
  - _Requisitos: 4_

- [x] 5. Redigir a Seção 5 — Estratégia de Erros
  - `D-4`: 200/404/400; tabela de categorias
  - _Requisitos: 5_

- [x] 6. Produzir o `openapi.yaml`
  - Materializar rota, esquemas e respostas em OpenAPI consistente
  - _Requisitos: 2, 3, 4, 5_

- [x] 7. Redigir a Seção 6 (matriz + gate) e conferir R1–R6
  - Matriz contrato↔canônico/`R-n`/`D-n`; condição de entrada do estágio 7
  - _Requisitos: 1, 6_
