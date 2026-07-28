# Plano de Implementação — legacy-evidence-payroll-processing

Estágio *document-first*: a "implementação" (`spec-impl`) produz o `legacy-evidence-spec.md` com âncoras `E-n`. `(P)` = extração de evidência de partes independentes.

- [x] 1. Redigir a Seção 1 — Autoridade e Disciplina de Evidência
  - Gates 1–2; C1–C4; classificação evidência/inferência/ambiguidade; regras de âncora
  - _Requisitos: 1_

- [x] 2. Redigir a Seção 2 — Estrutura e Propriedade
  - Parágrafos da capacidade e papéis; propriedade primária de cada etapa; `E-n`
  - _Requisitos: 2_

- [x] 3. Redigir a Seção 3 — Etapas da Operação (P)
  - `E-n` de pré-condição (`:454-470`), coleta (`:415-440`), cálculo (`:472-482`), persistência (`:484-500`)
  - _Requisitos: 3_

- [x] 4. Redigir a Seção 4 — Modelo de Dados e Campos (P)
  - `E-n` de campos/formatos (`PIC`), taxas (`:68-69`), registro `PAY-*` (`:27-37`), persistência LINE SEQUENTIAL
  - _Requisitos: 4_

- [x] 5. Redigir a Seção 5 — Complexidade e Candidatos a Achado (P)
  - `E-n` de I/O de console e dependência de arquivo; net sem guarda e `WS-CALC-NET` sem sinal; validação ausente — como comportamento observável
  - _Requisitos: 5_

- [x] 6. Redigir a Seção 6 — Ambiguidades e Gate
  - Ancorar A-1/A-2; status bloqueante; condição de entrada do estágio 4
  - _Requisitos: 6_

- [x] 7. Conferir R1–R6 e amostrar `E-n` contra `payroll.cbl`
  - Verificação por inspeção
  - _Requisitos: 1, 2, 3, 4, 5, 6_
