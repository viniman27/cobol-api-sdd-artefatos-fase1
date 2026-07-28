# Plano de Implementação — capability-semantics-auth-code-generation

Estágio *document-first*: a "implementação" (`spec-impl`) produz o `capability-semantics-spec.md`. Sem `(P)`: reconstrução semântica inicial é instável → sequencial.

- [x] 1. Redigir a Seção 1 — Autoridade e Integridade Semântica
  - Gate do estágio 3; C1–C4; disciplina de citação; sem vocabulário de interface
  - _Requisitos: 1_
- [x] 2. Redigir a Seção 2 — Modelo Semântico da Operação
  - Geração não-determinística, sem estado; propósito/saída/efeitos; citando `E-n`
  - _Requisitos: 2_
- [x] 3. Redigir a Seção 3 — Regras e Propriedades Nomeadas
  - `R-1` formato, `R-2` alfabeto hex, `R-3` não-determinismo; P2 cobertura (esperada, sem garantia)
  - _Requisitos: 3_
- [x] 4. Redigir a Seção 4 — Semântica dos Dados
  - `AuthCode`: 6 chars hex maiúsculos; sem estado persistente
  - _Requisitos: 4_
- [x] 5. Redigir a Seção 5 — Disposição de Ambiguidades
  - A-1 (unicidade não garantida) e A-2 (distribuição a observar), com interpretação e gatilho
  - _Requisitos: 5_
- [x] 6. Redigir a Seção 6 — Gate e Condição de Entrada do Estágio 5
  - Condições de completude + rastreabilidade
  - _Requisitos: 6_
- [x] 7. Conferir R1–R6; amostrar claims contra `E-n`
  - Verificação por inspeção
  - _Requisitos: 1, 2, 3, 4, 5, 6_
