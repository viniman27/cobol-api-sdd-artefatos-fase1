# Plano de Implementação — legacy-evidence-auth-code-generation

Estágio *document-first*: a "implementação" (`spec-impl`) produz o `legacy-evidence-spec.md` com âncoras `E-n`. `(P)` = extração independente.

- [x] 1. Redigir a Seção 1 — Autoridade e Disciplina de Evidência
  - Gates 1–2; C1–C4; classificação e regras de âncora
  - _Requisitos: 1_
- [x] 2. Redigir a Seção 2 — Estrutura e Contrato
  - `LINKAGE NewAuthCode x(6)`, `USING`, `GOBACK`; dados locais (`HexDigits` etc.); `E-n`
  - _Requisitos: 2_
- [x] 3. Redigir a Seção 3 — Algoritmo (P)
  - `E-n` de seed do relógio (`:18`), `RANDOM(Seed)` (`:19`), laço (`:20-24`), hex (`:12`)
  - _Requisitos: 3_
- [x] 4. Redigir a Seção 4 — Propriedades Esperadas (do teste) (P)
  - `E-n` de P1 (hex válido) e P2 (cobertura do range) + comentário da colisão de seed
  - _Requisitos: 4_
- [x] 5. Redigir a Seção 5 — Complexidade e Candidatos a Achado (P)
  - `E-n` de não-determinismo; colisão de seed; viés de range — comportamento observável
  - _Requisitos: 5_
- [x] 6. Redigir a Seção 6 — Ambiguidades e Gate
  - Ancorar A-1/A-2; status; condição de entrada do estágio 4
  - _Requisitos: 6_
- [x] 7. Conferir R1–R6 e amostrar `E-n` contra os fontes
  - Verificação por inspeção
  - _Requisitos: 1, 2, 3, 4, 5, 6_
