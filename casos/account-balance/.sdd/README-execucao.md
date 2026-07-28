# Execução da Metodologia — Reescrita da Qualificação

Reexecução autocontida do pipeline SDD de 8 estágios sobre o `cobol-accounting-system`, usando o framework melhorado (`.sdd-v2`) e incorporando o feedback do orientador (reunião de 2026-06-12). Objetivo: produzir uma cadeia de artefatos limpa e defensável para reescrever a tese de qualificação.

## Decisões desta execução

- **Idioma dos artefatos**: português (PT-BR) — mapeia direto para a tese de qualificação.
- **Cadência**: estágio a estágio; **dentro de cada estágio, aprovação por fase interna** (requirements → design → tasks → impl/artefato), fiel ao ciclo do spec kit e ao human-in-the-loop.
- **Ferramenta**: execução conduzida pelos comandos reais do spec kit (`/sdd:spec-init → spec-requirements → spec-design → spec-tasks → spec-impl`), operando sobre este `.sdd/` na raiz do projeto.
- **Capacidade**: `account-balance` (gerenciamento de saldo de conta) — única capacidade do PoC, confirmada com o orientador.
- **Framework**: v2 promovido para o `.sdd/` raiz. A Fase 1 anterior foi preservada em `.sdd-fase1/`; a fonte documentada do framework permanece em `.sdd-v2/`.

## Estrutura

```
<raiz do projeto>/
  .sdd/
    steering/            memória do projeto (product, tech, structure, pipeline, glossary, research-questions)
    settings/            rules + templates v2
    specs/               artefatos desta execução, um diretório por estágio
    README-execucao.md   este arquivo
  legacy-cobol/          cópia congelada do COBOL de entrada (3 programas, 100 linhas, sem copybooks)
  .sdd-fase1/            backup da execução anterior (Fase 1, framework v1 + specs em inglês)
  .sdd-v2/               fonte documentada do framework melhorado
```

`legacy-cobol/` é a entrada legada congelada desta execução (cópia de `cobol-accounting-system/`), para reprodutibilidade: `main.cob`, `operations.cob`, `data.cob`, mais `README.md`/`TESTPLAN.md` originais. A camada de referência Node.js permanece em `cobol-accounting-system/node-accounting-app/` e é não-autoritativa.

## Melhorias do v2 aplicadas nesta execução

- vocabulário de nível de teste (sem "verificável"/"preservação de semântica" em *claims*)
- legado read-only; adaptação por *wrapper* (`rules/legacy-code-policy.md`)
- OpenAPI como formato do contrato (estágio 6)
- RESTler como mecanismo exploratório de validação (estágio 8)
- suíte de testes como artefato transferível
- observabilidade de custo (tokens por estágio) na proveniência
- questões de pesquisa atreladas aos estágios (`steering/research-questions.md`)

## Progresso dos estágios

Cada estágio percorre as fases `requirements → design → tasks → impl (artefato) → gate`, com aprovação humana em cada fase.

| Estágio | Artefato | Fase atual |
|---------|----------|------------|
| 1 | Pipeline Scope | **gate aprovado (2026-07-20)** — estágio completo |
| 2 | Capability Selection | **gate aprovado (2026-07-20)** — estágio completo |
| 3 | Legacy Evidence | **gate aprovado (2026-07-20)** — estágio completo |
| 4 | Capability Semantics | **gate aprovado (2026-07-20)** — estágio completo |
| 5 | Canonical Data Boundary | **gate aprovado (2026-07-20)** — estágio completo |
| 6 | API Contract (OpenAPI) | **gate aprovado (2026-07-20)** — estágio completo |
| 7 | Adapter Behavior | **gate aprovado (2026-07-20)** — estágio completo |
| 8 | Semantic Validation + Report | **gate aprovado (2026-07-20)** — estágio completo |

**Execução completa (estágios 1–8) e OPERACIONALIZADA.** Cadeia de artefatos íntegra e rastreável. O adaptador *wrapper* Node→COBOL (5 camadas) sobre o legado **não modificado** está em `operationalization/` (GnuCOBOL 3.2). Resultados reais (2026-07-20): suíte transferível **8/8 consistente**; fuzz property-based **0 violações de contrato, 103 achados de legado** (anomalias monetárias — `operationalization/FINDINGS.md`), reportados por `validation-report.md`. Pendente: RESTler (requer .NET); causa-raiz de DIV-2; custo em tokens.
