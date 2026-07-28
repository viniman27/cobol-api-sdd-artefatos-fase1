# Plano de Implementação — canonical-data-boundary-auth-code-generation

Estágio *document-first*: a "implementação" (`spec-impl`) produz o `canonical-data-boundary-spec.md`. Sem `(P)`: transição semântica→canônica instável → sequencial.

- [x] 1. Redigir a Seção 1 — Autoridade e Integridade da Fronteira
  - Gate do estágio 4; C1–C4; regra de derivação; sem transporte
  - _Requisitos: 1_
- [x] 2. Redigir a Seção 2 — Decisões de Projeto
  - `D-1` validável (formato/alfabeto) vs. não garantido (cobertura/unicidade); `D-2` não-determinismo exposto
  - _Requisitos: 2_
- [x] 3. Redigir a Seção 3 — Tipo Canônico
  - `AuthCode` = `^[0-9A-F]{6}$`, derivado de R-1/R-2
  - _Requisitos: 3_
- [x] 4. Redigir a Seção 4 — Fronteira Canônica da Operação
  - `gerarAuthCode`: sem entrada → `AuthCode`; mapeamento ao `CALL createAuthCode`
  - _Requisitos: 4_
- [x] 5. Redigir a Seção 5 — Nota de Propriedades para o Estágio 6
  - Contrato expressa R-1/R-2; não promete unicidade/uniformidade
  - _Requisitos: 5_
- [x] 6. Redigir a Seção 6 — Gate e Condição de Entrada do Estágio 6
  - Completude + rastreabilidade
  - _Requisitos: 6_
- [x] 7. Conferir R1–R6; cada elemento traça a `R-n`/`D-n`
  - Verificação por inspeção
  - _Requisitos: 1, 2, 3, 4, 5, 6_
