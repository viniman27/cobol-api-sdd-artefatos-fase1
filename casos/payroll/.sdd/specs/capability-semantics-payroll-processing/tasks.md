# Plano de Implementação — capability-semantics-payroll-processing

Estágio *document-first*: a "implementação" (`spec-impl`) produz o `capability-semantics-spec.md`. Sem `(P)`: reconstrução semântica inicial é fase instável → sequencial.

- [x] 1. Redigir a Seção 1 — Autoridade e Integridade Semântica
  - Gate do estágio 3; C1–C4; disciplina de citação `E-n`/inferência; sem vocabulário de interface
  - _Requisitos: 1_

- [x] 2. Redigir a Seção 2 — Modelo Semântico da Operação
  - Cálculo de folha: propósito, entradas, pré-condição (funcionário existente), comportamento, pós-condições, saídas, efeitos; citando `E-n`
  - _Requisitos: 2_

- [x] 3. Redigir a Seção 3 — Regras Nomeadas
  - `R-1` overtime, `R-2` gross, `R-3` tax, `R-4` net; ausência de guarda de net negativo como propriedade
  - _Requisitos: 3_

- [x] 4. Redigir a Seção 4 — Semântica dos Dados
  - Conceitos monetários e formatos; pré-condição de funcionário; persistência por período (C2)
  - _Requisitos: 4_

- [x] 5. Redigir a Seção 5 — Disposição de Ambiguidades
  - A-1 (net negativo/campo sem sinal) e A-2 (validação = decisão downstream), com interpretação e gatilho
  - _Requisitos: 5_

- [x] 6. Redigir a Seção 6 — Gate e Condição de Entrada do Estágio 5
  - Condições de completude + condição de rastreabilidade
  - _Requisitos: 6_

- [x] 7. Conferir R1–R6; amostrar claims contra `E-n`
  - Verificação por inspeção
  - _Requisitos: 1, 2, 3, 4, 5, 6_
