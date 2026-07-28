# Plano de Implementação — adapter-behavior-payroll-processing

Estágio de adaptação: a "implementação" (`spec-impl`) produz o `adapter-behavior-spec.md`. O código do adaptador + suíte é operacionalização (estágio 8). Sem `(P)`: primeira derivação instável → sequencial.

- [x] 1. Redigir a Seção 1 — Autoridade e Integridade do Adaptador
  - Gate do estágio 6; `D-1..D-4`; legado read-only; não-reinterpretação
  - _Requisitos: 1_

- [x] 2. Redigir a Seção 2 — Estratégia de Adaptação
  - Wrapper 5 camadas (`D-5`) com binding que faz login e navega o menu; ambiente vs. código
  - _Requisitos: 2_

- [x] 3. Redigir a Seção 3 — Mapeamento de Comportamento
  - `POST /payroll/calculations` → login→menu 2→entradas→cálculo; "Employee not found!"→404; net observado
  - _Requisitos: 3_

- [x] 4. Redigir a Seção 4 — Modelo de Estado e Sessão
  - Arquivos flat (C2): seed de `employee.dat`; anexo a `payroll.dat`; isolamento por diretório
  - _Requisitos: 4_

- [x] 5. Redigir a Seção 5 — Comportamento de Erro e de Borda
  - Validação 400 (antes do legado); 404; integração 5xx; net anômalo não mascarado (`D-n`)
  - _Requisitos: 5_

- [x] 6. Redigir a Seção 6 — Notas de Implementação e Suíte Transferível
  - Notas não-autoritativas; suíte contra o contrato
  - _Requisitos: 6_

- [x] 7. Redigir a Seção 7 (Gate) e conferir R1–R7
  - Condições de completude; condição de entrada do estágio 8
  - _Requisitos: 7_
