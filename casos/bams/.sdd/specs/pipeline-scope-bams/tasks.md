# Plano de Implementação — pipeline-scope-bams

Estágio *document-first*: a "implementação" (`spec-impl`) produz o `pipeline-scope-spec.md`. `(P)` = seções independentes.

- [x] 1. Confirmar a fonte congelada e o inventário base
  - 6 `.cbl` + 9 `.cpy`; ~1105 linhas; compila em GnuCOBOL; sem CICS
  - _Requisitos: 1_
- [x] 2. Redigir a Seção 1 — Identificação da Camada de Fontes
  - Programas + copybooks (dados `DD-*`, telas `SC-*`); características (curses, `CALL USING`)
  - _Requisitos: 1_
- [x] 3. Redigir a Seção 2 — Fronteira de Capacidade (panorama)
  - Capacidades candidatas; fora de escopo; restrições C1 (curses)/C2/C3/C4; candidato createAuthCode; notas PoC vs. institucional
  - _Requisitos: 2_
- [x] 4. Redigir a Seção 3 — Mapa de Estágios e Separações (P)
  - Oito estágios; compromissos; legado read-only
  - _Requisitos: 3_
- [x] 5. Redigir a Seção 4 — Contexto de Pesquisa e Papel do LLM (P)
  - Objetivo nível-teste; 3º caso (property-based); restrições; papel/proveniência do LLM
  - _Requisitos: 4_
- [x] 6. Redigir a Seção 5 e o Gate
  - Cadeia de artefatos; condições de gate e entrada do estágio 2
  - _Requisitos: 5_
- [x] 7. Conferir R1–R5 contra o documento e o fonte
  - Verificação por inspeção
  - _Requisitos: 1, 2, 3, 4, 5_
