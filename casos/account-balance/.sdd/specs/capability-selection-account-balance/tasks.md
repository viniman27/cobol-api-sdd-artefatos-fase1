# Plano de Implementação — capability-selection-account-balance

Estágio *document-first*: a "implementação" (`spec-impl`) produz o artefato autoritativo `capability-selection-spec.md`. As tarefas produzem e conferem esse documento, não código. `(P)` marca tarefas paralelizáveis com segurança (seções independentes, sem sobreposição).

- [x] 1. Redigir a Seção 1 — Autoridade Upstream e Restrições Herdadas
  - Nomear o gate aprovado do estágio 1 como condição de entrada; reafirmar C1–C4 como herdáveis
  - _Requisitos: 1_

- [x] 2. Redigir a Seção 2 — Identificação da Capacidade
  - Nomear/caracterizar account-balance; operações preliminares (consulta/crédito/débito); fronteira operacional e foco único
  - _Requisitos: 2_

- [x] 3. Redigir a Seção 3 — Justificativa de Seleção (P)
  - Critérios de seleção; enquadramento honesto de "seleção determinada" (mecanismo vs. espaço de escolha); nota de aplicabilidade institucional
  - _Requisitos: 3_

- [x] 4. Redigir a Seção 4 — Escopo de Evidência Downstream (P)
  - Fontes primárias priorizadas; alvo de coleta para o estágio 3; fatores de complexidade como itens de evidência
  - _Requisitos: 4_

- [x] 5. Redigir o Registro de Ambiguidades
  - A-1 (READ-antes-de-computar) e A-2 (valor inicial duplicado) como itens `A-n`, com exposição, impacto e status não-bloqueante
  - _Requisitos: 5_

- [x] 6. Conferir cada critério de aceitação (R1–R5) contra o documento e registrar o gate
  - Verificação por inspeção via tabela de rastreabilidade; sem teste de software neste estágio
  - _Requisitos: 1, 2, 3, 4, 5_
