# Plano de Implementação — capability-selection-auth-code-generation

Estágio *document-first*: a "implementação" (`spec-impl`) produz o `capability-selection-spec.md`. `(P)` = seções independentes.

- [x] 1. Redigir a Seção 1 — Autoridade Upstream e Restrições Herdadas
  - Gate do estágio 1; C1–C4; posicionar entre as candidatas
  - _Requisitos: 1_
- [x] 2. Redigir a Seção 2 — Identificação da Capacidade
  - auth-code-generation: caracterização, etapas preliminares, fronteira, foco único
  - _Requisitos: 2_
- [x] 3. Redigir a Seção 3 — Justificativa de Seleção (P)
  - Critérios (autocontida/testável/evita curses/property-based); rejeição das demais; contraste; nota institucional
  - _Requisitos: 3_
- [x] 4. Redigir a Seção 4 — Escopo de Evidência Downstream (P)
  - Fontes (`createAuthCode` + teste); alvo de coleta; fatores de complexidade (não-determinismo)
  - _Requisitos: 4_
- [x] 5. Redigir o Registro de Ambiguidades
  - A-1 (colisão de seed) e A-2 (viés de range), com exposição, impacto e status não-bloqueante
  - _Requisitos: 5_
- [x] 6. Conferir critérios (R1–R5) e registrar o gate
  - Verificação por inspeção
  - _Requisitos: 1, 2, 3, 4, 5_
