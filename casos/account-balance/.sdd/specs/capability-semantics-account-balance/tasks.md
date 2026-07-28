# Plano de Implementação — capability-semantics-account-balance

Estágio *document-first*: a "implementação" (`spec-impl`) produz o artefato autoritativo `capability-semantics-spec.md`. As tarefas produzem e conferem esse documento, não código. Sem marcadores `(P)`: reconstrução semântica inicial é fase instável (`tasks-parallel-analysis.md`) → execução sequencial.

- [x] 1. Redigir a Seção 1 — Autoridade Upstream e Integridade Semântica
  - Citar o gate do estágio 3; reafirmar C1–C4; declarar a disciplina de citação `E-n`/inferência e a ausência de vocabulário de interface
  - _Requisitos: 1_

- [x] 2. Redigir a Seção 2 — Modelo Semântico das Operações
  - Consulta/crédito/débito: propósito, entradas (significado), pré-condições, comportamento, pós-condições, saídas, efeitos; cada elemento citando `E-n`
  - _Requisitos: 2_

- [x] 3. Redigir a Seção 3 — Regras Nomeadas
  - `R-1` Proteção contra Saldo Negativo: enunciado, resultado aceito, resultado rejeitado, escopo (só débito), evidência (E-18, E-10)
  - _Requisitos: 3_

- [x] 4. Redigir a Seção 4 — Semântica dos Dados
  - Conceito de saldo; identidade singleton (C1); escopo de sessão (C2); persistência; valor inicial (E-14 + disposição A-2); protocolo READ como pré-condição (disposição A-1)
  - _Requisitos: 4_

- [x] 5. Redigir a Seção 5 — Disposição de Ambiguidades
  - A-1 (pré-condição READ-antes-de-computar) e A-2 (código morto; autoridade em DataProgram), com interpretação adotada e gatilho de revisão
  - _Requisitos: 5_

- [x] 6. Redigir a Seção 6 — Gate e Condição de Entrada do Estágio 5
  - Condições de completude (operações, regras, dados, ambiguidades) + condição semântica de rastreabilidade
  - _Requisitos: 6_

- [x] 7. Conferir cada critério de aceitação (R1–R6); amostrar claims contra `E-n`/rótulos de inferência
  - Verificação por inspeção; sem teste de software neste estágio
  - _Requisitos: 1, 2, 3, 4, 5, 6_
