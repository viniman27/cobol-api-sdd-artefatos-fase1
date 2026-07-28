# Plano de Implementação — legacy-evidence-account-balance

Estágio *document-first*: a "implementação" (`spec-impl`) produz o artefato autoritativo `legacy-evidence-spec.md`. As tarefas produzem e conferem esse documento com âncoras `E-n`, não código. `(P)` marca extração de evidência de partes independentes (paralelizável com segurança, `tasks-parallel-analysis.md`).

- [x] 1. Redigir a Seção 1 — Autoridade Upstream e Disciplina de Qualidade de Evidência
  - Citar gates 1–2; reafirmar C1–C4; declarar a classificação evidência/inferência/ambiguidade e as regras de âncora
  - _Requisitos: 1_

- [x] 2. Redigir a Seção 2 — Evidência dos Programas-Fonte
  - Inventário dos 3 programas com papéis e `E-n` estruturais (WORKING-STORAGE, LINKAGE, CALL, EVALUATE); propriedade primária
  - _Requisitos: 2_

- [x] 3. Redigir a Seção 3 — Evidência por Ramo de Operação (P)
  - `E-n` ancorados de TOTAL (`operations.cob:16-18`), CREDIT (`:20-26`), DEBIT (`:28-39`)
  - _Requisitos: 3_

- [x] 4. Redigir a Seção 4 — Protocolo de Acesso a Dados e Modelo de Saldo (P)
  - `E-n` de READ/WRITE (`data.cob:16-20`), campo de saldo `PIC 9(6)V99`/`VALUE 1000.00`, despacho e literais (`main.cob:22-33`)
  - _Requisitos: 4_

- [x] 5. Redigir a Seção 5 — Fatores de Complexidade e Guarda de Débito (P)
  - `E-n` de I/O de console, estado em memória, despacho por literais; a guarda `IF FINAL-BALANCE >= AMOUNT` (`operations.cob:32`) como comportamento observável, sem nomear intenção
  - _Requisitos: 5_

- [x] 6. Redigir a Seção 6 — Registro de Ambiguidades e Gate
  - Ancorar A-1 (`operations.cob:17,23,31`) e A-2 (`operations.cob:8`, `data.cob:6`); status bloqueante; condição de entrada do estágio 4
  - _Requisitos: 6_

- [x] 7. Conferir cada critério de aceitação (R1–R6) e amostrar `E-n` contra `legacy-cobol/`
  - Verificação por inspeção; amostra de âncoras deve resolver para as linhas citadas
  - _Requisitos: 1, 2, 3, 4, 5, 6_
