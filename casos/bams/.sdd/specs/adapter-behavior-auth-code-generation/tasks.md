# Plano de Implementação — adapter-behavior-auth-code-generation

Estágio de adaptação: a "implementação" (`spec-impl`) produz o `adapter-behavior-spec.md`. O código (harness + adaptador + suíte) é operacionalização (estágio 8). Sem `(P)`: sequencial.

- [x] 1. Redigir a Seção 1 — Autoridade e Integridade do Adaptador
  - Gate do estágio 6; `D-1..D-3`; legado read-only; não-reinterpretação
  - _Requisitos: 1_
- [x] 2. Redigir a Seção 2 — Estratégia de Adaptação
  - Wrapper `D-4` com harness COBOL que `CALL createAuthCode`; ambiente vs. núcleo
  - _Requisitos: 2_
- [x] 3. Redigir a Seção 3 — Mapeamento de Comportamento
  - `POST /auth-codes` → harness `CALL` → parse do código; valor do legado
  - _Requisitos: 3_
- [x] 4. Redigir a Seção 4 — Modelo de Estado
  - Sem estado; seed do relógio no legado; adaptador não gerencia seed
  - _Requisitos: 4_
- [x] 5. Redigir a Seção 5 — Comportamento de Erro e de Borda
  - Integração 5xx; saída fora do pattern; propriedades não mascaradas
  - _Requisitos: 5_
- [x] 6. Redigir a Seção 6 — Notas de Implementação e Suíte Transferível
  - Notas não-autoritativas; suíte property-based contra o contrato
  - _Requisitos: 6_
- [x] 7. Redigir a Seção 7 (Gate) e conferir R1–R7
  - Completude; condição de entrada do estágio 8
  - _Requisitos: 7_
