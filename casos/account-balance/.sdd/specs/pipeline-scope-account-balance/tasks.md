# Plano de Implementação — pipeline-scope-account-balance

Estágio *document-first*: a "implementação" (`spec-impl`) produz o artefato autoritativo `pipeline-scope-spec.md`. As tarefas abaixo produzem e conferem esse documento, não código. Marcador `(P)` indica tarefas paralelizáveis com segurança (seções independentes, sem sobreposição de propriedade); a fase de escopo é estável o suficiente para isso.

- [x] 1. Confirmar a entrada legada congelada e o inventário base
  - Conferir `legacy-cobol/` (3 `.cob`) e a contagem reconciliada (100 COBOL / ~192 PoC) já registrada em `research.md`
  - _Requisitos: 1_

- [x] 2. Redigir a Seção 1 — Identificação da Camada de Fontes
  - Tabela de programas COBOL (arquivo, linhas, papel) e Seção 1.2 declarando a referência Node.js como não-autoritativa
  - _Requisitos: 1_

- [x] 3. Redigir a Seção 2 — Fronteira de Capacidade
  - Operações em/fora de escopo; registrar C1–C4 como restrições herdáveis; notas PoC vs. institucional
  - _Requisitos: 2_

- [x] 4. Redigir a Seção 3 — Mapa de Estágios e Compromissos de Separação (P)
  - Sequência dos 8 estágios e os compromissos de separação estrutural
  - _Requisitos: 3_

- [x] 5. Redigir a Seção 4 — Contexto de Pesquisa e Papel do LLM (P)
  - Objetivo em vocabulário de nível de teste; restrições do legado; papel assistivo do LLM e proveniência (incl. custo em tokens)
  - _Requisitos: 4_

- [x] 6. Redigir a Seção 5 e o Gate de Completude
  - Cadeia de artefatos; condições de gate verificáveis e condição de entrada do estágio 2
  - _Requisitos: 5_

- [x] 7. Conferir cada critério de aceitação (R1–R5) contra o documento e registrar o resultado do gate
  - Verificação por inspeção via tabela de rastreabilidade; sem teste de software neste estágio
  - _Requisitos: 1, 2, 3, 4, 5_
