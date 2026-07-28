# Documento de Design — pipeline-scope-payroll

> Estágio *document-first*. O "design" é a arquitetura do **documento de escopo** do run Payroll. Seções de implementação do template omitidas (`design-principles.md`).

## Visão Geral

Documento de escopo em cinco seções + gate, delimitando a fonte Payroll (sistema multi-capacidade), as fronteiras, o enquadramento de pesquisa e a cadeia de artefatos. Otimiza rastreabilidade e herança de restrições; a seleção da capacidade é do estágio 2.

### Objetivos

- inventariar a fonte Payroll e mapear as capacidades candidatas
- registrar restrições herdáveis (credenciais hardcoded, arquivos flat, console, read-only)
- estabelecer o gate de entrada no estágio 2

### Não-Objetivos

- selecionar/justificar a capacidade (estágio 2)
- interpretar comportamento (estágios 3–4)

## Arquitetura

### Padrão e Mapa de Fronteiras

```mermaid
flowchart LR
    L[legacy-cobol/ payroll.cbl + enhanced_modules.cbl] --> S1[Doc de Escopo - 5 seções + gate]
    S1 --> G{Gate}
    G -->|Aprovado| S2[Estágio 2 - Seleção entre capacidades candidatas]
```

- **Entrada**: fonte Payroll congelada (autoritativa); sem camada de referência
- **Saída**: fronteiras + capacidades candidatas + restrições, consumidas pelo estágio 2

### Alinhamento com Steering

- capability-first (panorama, não seleção antecipada); vocabulário de nível de teste; legado read-only (C4).

## Fluxos do Sistema

### Fluxo do Gate de Escopo

Inventário → panorama de capacidades → fronteiras/restrições → contexto de pesquisa → cadeia + gate → (revisão) → estágio 2.

## Rastreabilidade de Requisitos

| Requisito | Resumo | Seção do artefato |
| --- | --- | --- |
| 1 | Identificação da camada de fontes | Seção 1 |
| 2 | Fronteira de capacidade (panorama) | Seção 2 |
| 3 | Cobertura de estágios e separação | Seção 3 |
| 4 | Contexto de pesquisa e LLM | Seção 4 |
| 5 | Cadeia de artefatos e gate | Seção 5 + Gate |

## Componentes (Seções do Documento)

| Seção | Intenção | Cobre |
| --- | --- | --- |
| 1 | Inventário da fonte Payroll | R1 |
| 2 | Capacidades candidatas + fronteiras + restrições | R2 |
| 3 | Mapa de estágios e separações | R3 |
| 4 | Pesquisa (2º caso empírico) e LLM | R4 |
| 5 | Cadeia de artefatos e gate | R5 |

**Contrato de saída para o estágio 2**: lista de capacidades candidatas + restrições herdáveis + stubs fora de escopo.

## Decisões de Design

Detalhes em `research.md`: panorama de capacidades no escopo (sistema multi-capacidade); stubs fora de escopo; 727 linhas, sem referência Node.js.

## Estratégia de Verificação (do documento)

Inspeção: cada critério mapeia a uma seção; o gate confere inventário, panorama, restrições e as notas PoC vs. institucional contra o fonte congelado.
