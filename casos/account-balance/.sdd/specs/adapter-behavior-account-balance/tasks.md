# Plano de Implementação — adapter-behavior-account-balance

Estágio de adaptação: a "implementação" (`spec-impl`) produz o artefato autoritativo `adapter-behavior-spec.md` (especificação de comportamento). O código concreto do adaptador + suíte transferível é operacionalização subordinada, tratada como auxiliar (requer toolchain COBOL/binding para executar). Sem `(P)`: primeira derivação do comportamento do adaptador é fase instável.

- [x] 1. Redigir a Seção 1 — Autoridade Upstream e Integridade do Adaptador
  - Citar o gate do estágio 6; `D-1`/`D-2`/`D-3` vinculantes; declarar legado read-only e não-reinterpretação do contrato
  - _Requisitos: 1_

- [x] 2. Redigir a Seção 2 — Estratégia de Adaptação
  - Wrapper em 5 camadas (`D-4`) sobre o COBOL não modificado; declaração de autoridade semântica; ambiente vs. código
  - _Requisitos: 2_

- [x] 3. Redigir a Seção 3 — Mapeamentos de Comportamento por Operação
  - Cada rota do contrato → ramo legado; ponto de `R-1` na camada 5; produção das variantes de resultado
  - _Requisitos: 3_

- [x] 4. Redigir a Seção 4 — Modelo de Estado e Sessão
  - Escopo de sessão (C2); inicialização consistente com `DataProgram` (A-2)
  - _Requisitos: 4_

- [x] 5. Redigir a Seção 5 — Comportamento de Erro e de Borda
  - Validação (400 antes do legado); rejeição de negócio (200 `DebitRejected`); indisponibilidade (5xx); defeito não mascarado (`D-n`)
  - _Requisitos: 5_

- [x] 6. Redigir a Seção 6 — Notas de Implementação e Suíte Transferível
  - Notas não-autoritativas (5 camadas); exigir suíte fraseada contra o contrato (transferível), base dos `V-n` do estágio 8
  - _Requisitos: 6_

- [x] 7. Redigir a Seção 7 (Gate) e conferir R1–R7
  - Condições de completude (mapeamentos, estado, erros, não-reinterpretação); condição de entrada do estágio 8; verificação por inspeção
  - _Requisitos: 7_
