# Plano de Implementação — pipeline-scope-payroll

Estágio *document-first*: a "implementação" (`spec-impl`) produz o `pipeline-scope-spec.md`. As tarefas produzem/conferem o documento. `(P)` = seções independentes (fase de escopo estável).

- [x] 1. Confirmar a fonte congelada e o inventário base
  - `payroll/legacy-cobol/` (2 `.cbl` + 3 `.dat`/`.txt`); 727 linhas; sem CICS/copybooks
  - _Requisitos: 1_

- [x] 2. Redigir a Seção 1 — Identificação da Camada de Fontes
  - Programas, arquivos de dados, características estruturais; sem camada de referência
  - _Requisitos: 1_

- [x] 3. Redigir a Seção 2 — Fronteira de Capacidade (panorama)
  - Capacidades candidatas ancoradas; stubs fora de escopo; restrições herdáveis (credenciais, arquivos flat, console, read-only); notas PoC vs. institucional
  - _Requisitos: 2_

- [x] 4. Redigir a Seção 3 — Mapa de Estágios e Separações (P)
  - Oito estágios; compromissos de separação; legado read-only
  - _Requisitos: 3_

- [x] 5. Redigir a Seção 4 — Contexto de Pesquisa e Papel do LLM (P)
  - Objetivo nível-teste; run como 2º caso empírico; restrições do legado; papel/proveniência do LLM
  - _Requisitos: 4_

- [x] 6. Redigir a Seção 5 e o Gate
  - Cadeia de artefatos; condições de gate e entrada do estágio 2
  - _Requisitos: 5_

- [x] 7. Conferir critérios de aceitação (R1–R5) contra o documento e o fonte
  - Verificação por inspeção
  - _Requisitos: 1, 2, 3, 4, 5_
