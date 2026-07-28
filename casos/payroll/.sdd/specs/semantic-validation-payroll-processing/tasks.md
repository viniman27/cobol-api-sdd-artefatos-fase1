# Plano de Implementação — semantic-validation-payroll-processing

Estágio de validação: a "implementação" (`spec-impl`) produz o **plano** (`semantic-validation-spec.md`) e o **relatório** (`validation-report.md`). Sequencial. Vocabulário nível-teste.

- [x] 1. Plano — §1 (autoridade, escopo) e §2 (oráculos: COBOL real primário)
  - _Requisitos: 1, 2_
- [x] 2. Plano — §3 (cenários `V-n`: cálculo, funcionário inexistente, validação, exploratório net negativo)
  - _Requisitos: 3_
- [x] 3. Plano — §4 (cobertura) e §5-6 (protocolo + fuzz/RESTler)
  - _Requisitos: 4, 5_
- [x] 4. Relatório — resultados por `V-n` e `DIV-n`
  - _Requisitos: 6_
- [x] 5. Relatório — conformidade escopada, limitações, gate
  - _Requisitos: 6, 7_
- [x] 6. Conferir R1–R7; ancoragem e ausência de overclaim
  - _Requisitos: 1, 2, 3, 4, 5, 6, 7_
