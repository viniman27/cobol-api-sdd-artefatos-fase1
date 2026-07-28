# Documento de Design — canonical-data-boundary-account-balance

> Estágio *document-first* de modelagem canônica. O "design" é a **arquitetura do documento de fronteira canônica**. Decisões `D-n` em `research.md`. Seções de implementação do template omitidas (`design-principles.md`). Sem vocabulário de transporte.

## Visão Geral

O artefato do estágio 5 estabelece os significados de dados neutros em tecnologia: decisão de identidade (`D-1`), tipos canônicos, fronteiras canônicas por operação e o modelo de resultado de débito. Cada elemento deriva de `R-n`/semântica ou de `D-n`.

### Objetivos

- registrar `D-1` (modelo singleton / sem identificador de conta)
- definir `MonetaryValue` e `DebitOutcome`
- delimitar as operações em termos canônicos, com mapeamento legado

### Não-Objetivos

- endpoints, métodos HTTP, status, serialização (estágio 6)
- adaptador/implementação (estágio 7)

## Arquitetura

### Padrão e Mapa de Fronteiras

Documento: autoridade upstream → decisão de identidade → tipos canônicos → fronteiras por operação → modelo de resultado de débito → gate.

```mermaid
flowchart LR
    S4[Estágio 4 - Semântica R-n] --> CDB[Fronteira Canônica - D-1, MonetaryValue, DebitOutcome]
    CDB --> G{Gate}
    G -->|Aprovado| S6[Estágio 6 - Contrato OpenAPI]
```

- **Entrada autoritativa**: gate do estágio 4 (semântica + `R-1` + A-1/A-2 dispostas)
- **Saída**: `D-1` + tipos canônicos + fronteiras por operação, consumidos pelo estágio 6

### Alinhamento com Steering

- canonicalização antes de escolhas de tecnologia (`design-principles.md`)
- decisões vivem onde são tomadas (`D-1` aqui; `steering/pipeline.md`)
- rastreabilidade canônico↔`R-n`/`D-n`

## Fluxos do Sistema

### Fluxo do Gate de Fronteira

Herança → decisão de identidade → tipos → fronteiras por operação → modelo de resultado → gate → (revisão) → entrada no estágio 6.

## Rastreabilidade de Requisitos

| Requisito | Resumo | Seção do artefato realizadora |
| --- | --- | --- |
| 1 | Autoridade e integridade da fronteira | Seção 1 + Disciplina |
| 2 | Decisão do modelo de identidade | Seção 2 (`D-1`) |
| 3 | Tipos canônicos | Seção 3 |
| 4 | Fronteiras canônicas por operação | Seção 4 |
| 5 | Modelo de resultado de débito | Seção 5 |
| 6 | Gate e entrada do estágio 6 | Seção 6 |

## Componentes e Contratos (Seções do Documento)

| Seção | Intenção | Cobre | Entrada | Saída |
| --- | --- | --- | --- | --- |
| 1 | Autoridade e disciplina | R1 | gate 4 | herança + regra de derivação |
| 2 | Decisão de identidade | R2 | C1, semântica | `D-1` singleton |
| 3 | Tipos canônicos | R3 | E-13, R-1 | `MonetaryValue`, `DebitOutcome` |
| 4 | Fronteiras por operação | R4 | semântica das operações | entradas/saídas canônicas + mapeamento |
| 5 | Modelo de resultado de débito | R5 | R-1 | variantes + nota de mapeamento p/ estágio 6 |
| 6 | Gate | R6 | seções 2–5 | condição de entrada do estágio 6 |

**Contrato de saída para o estágio 6**: `D-1` + `MonetaryValue` + `DebitOutcome` + fronteiras por operação, prontos para derivação do contrato OpenAPI.

## Decisões de Design

Detalhes em `research.md`. Resumo:

- **`D-1` Modelo Singleton / Sem Identificador de Conta** — fidelidade ao legado (C1); consequências propagadas aos estágios 6 e 8.
- **`MonetaryValue`** — não-negativo, 2 casas, máx 999999.99 (de E-13).
- **`DebitOutcome` discriminado** — Aceito/Rejeitado, de `R-1`.

## Estratégia de Verificação (do documento)

Verificação por inspeção: cada critério mapeia a uma seção; o gate confere que cada elemento canônico traça a `R-n` ou `D-n` e que não há vocabulário de transporte.
