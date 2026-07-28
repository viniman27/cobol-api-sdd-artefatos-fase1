# Plano de Implementação — api-contract-auth-code-generation

Estágio de contrato: a "implementação" (`spec-impl`) produz o `api-contract-spec.md` **e** o `openapi.yaml`. Sem `(P)`: sequencial.

- [x] 1. Redigir a Seção 1 — Autoridade e Integridade do Contrato
  - Gate do estágio 5; `D-1`/`D-2`; OpenAPI
  - _Requisitos: 1_
- [x] 2. Redigir a Seção 2 — Superfície de Operação
  - `POST /auth-codes` (`D-3`)
  - _Requisitos: 2_
- [x] 3. Redigir a Seção 3 — Esquema de Tipo
  - `AuthCode` (`pattern: ^[0-9A-F]{6}$`)
  - _Requisitos: 3_
- [x] 4. Redigir a Seção 4 — Contrato de Comportamento (EARS)
  - 201 com authCode válido; sem entrada
  - _Requisitos: 4_
- [x] 5. Redigir a Seção 5 — Estratégia de Propriedades
  - Contrato expressa R-1/R-2; não promete unicidade/uniformidade (D-1)
  - _Requisitos: 5_
- [x] 6. Produzir o `openapi.yaml`
  - Materializar rota, esquema e resposta em OpenAPI consistente
  - _Requisitos: 2, 3, 4, 5_
- [x] 7. Redigir a Seção 6 (matriz + gate) e conferir R1–R6
  - Matriz contrato↔canônico/`R-n`/`D-n`; condição de entrada do estágio 7
  - _Requisitos: 1, 6_
