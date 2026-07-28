# Documento de Design — pipeline-scope-bams

> Estágio *document-first*. Arquitetura do documento de escopo do run BAMS. Seções de implementação omitidas.

## Visão Geral

Documento de escopo em cinco seções + gate, delimitando a fonte BAMS (sistema multi-capacidade com UI curses e copybooks), as fronteiras, o enquadramento de pesquisa e a cadeia de artefatos. A seleção da capacidade é do estágio 2.

### Objetivos

- inventariar a fonte (programas + copybooks) e as capacidades candidatas
- registrar restrições herdáveis (curses C1, persistência, subprogramas, read-only)
- estabelecer o gate de entrada no estágio 2

### Não-Objetivos

- selecionar a capacidade (estágio 2); interpretar comportamento (estágios 3–4)

## Arquitetura

### Padrão e Mapa de Fronteiras

```mermaid
flowchart LR
    L[legacy-cobol/ 6 .cbl + 9 .cpy] --> S1[Doc de Escopo - 5 seções + gate]
    S1 --> G{Gate}
    G -->|Aprovado| S2[Estágio 2 - Seleção - candidato createAuthCode]
```

- **Entrada**: fonte BAMS congelada (autoritativa); sem camada de referência
- **Saída**: fronteiras + capacidades candidatas + restrições (incl. C1 curses), para o estágio 2

### Alinhamento com Steering

- capability-first; vocabulário de nível de teste; legado read-only (C4).

## Rastreabilidade de Requisitos

| Requisito | Resumo | Seção |
| --- | --- | --- |
| 1 | Identificação da camada de fontes | Seção 1 |
| 2 | Fronteira de capacidade (panorama + C1 curses) | Seção 2 |
| 3 | Cobertura de estágios e separação | Seção 3 |
| 4 | Contexto de pesquisa e LLM | Seção 4 |
| 5 | Cadeia de artefatos e gate | Seção 5 + Gate |

## Componentes (Seções do Documento)

| Seção | Intenção | Cobre |
| --- | --- | --- |
| 1 | Inventário (programas + copybooks) | R1 |
| 2 | Capacidades candidatas + restrições (C1 curses) | R2 |
| 3 | Mapa de estágios e separações | R3 |
| 4 | Pesquisa (3º caso, property-based) e LLM | R4 |
| 5 | Cadeia de artefatos e gate | R5 |

**Contrato de saída para o estágio 2**: capacidades candidatas + restrições + candidato `createAuthCode` (evita curses).

## Decisões de Design

Detalhes em `research.md`: panorama de capacidades; curses (C1) como restrição de operacionalização; `createAuthCode` sinalizado como candidato subprograma; ~1105 linhas com copybooks, sem referência.

## Estratégia de Verificação (do documento)

Inspeção: cada critério mapeia a uma seção; o gate confere inventário, panorama, restrições (incl. C1) e notas PoC vs. institucional contra o fonte congelado.
