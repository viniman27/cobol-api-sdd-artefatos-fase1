# Documento de Design — canonical-data-boundary-payroll-processing

> Estágio *document-first* de modelagem canônica. Decisões `D-n` em `research.md`. Sem transporte.

## Visão Geral

Estabelece tipos canônicos, a operação `calcularFolha` e as decisões `D-1` (validação = modernização) e `D-2` (net exposto como observado). Cada elemento deriva de `R-n`/`D-n`.

### Objetivos

- `MonetaryValue`, `PayrollInput`, `PayrollResult`
- operação canônica com variantes de resultado
- registrar `D-1` e `D-2`

### Não-Objetivos

- endpoints/métodos/status (estágio 6)

## Arquitetura

### Padrão e Mapa de Fronteiras

```mermaid
flowchart LR
    S4[Estágio 4 - Semântica R-1..R-4] --> CDB[Fronteira Canônica - tipos + D-1/D-2]
    CDB --> G{Gate}
    G -->|Aprovado| S6[Estágio 6 - Contrato OpenAPI]
```

- **Entrada**: gate do estágio 4 (`R-1..R-4` + A-1/A-2 dispostas)
- **Saída**: tipos + operação + `D-1/D-2`, para o estágio 6

### Alinhamento com Steering

- canonicalização antes de tecnologia; decisões vivem onde são tomadas; nível de teste.

## Rastreabilidade de Requisitos

| Requisito | Resumo | Seção |
| --- | --- | --- |
| 1 | Autoridade e integridade | Seção 1 |
| 2 | Decisões `D-n` | Seção 2 (D-1, D-2) |
| 3 | Tipos canônicos | Seção 3 |
| 4 | Fronteira da operação | Seção 4 |
| 5 | Modelo de resultado | Seção 5 |
| 6 | Gate | Seção 6 |

## Componentes (Seções do Documento)

| Seção | Intenção | Cobre |
| --- | --- | --- |
| 1 | Autoridade e disciplina | R1 |
| 2 | `D-1` validação, `D-2` net exposto | R2 |
| 3 | `MonetaryValue`, `PayrollInput`, `PayrollResult` | R3 |
| 4 | Operação `calcularFolha` + mapeamento legado | R4 |
| 5 | Variantes: success / employee_not_found / validation_error | R5 |
| 6 | Gate | R6 |

**Contrato de saída para o estágio 6**: tipos + operação + variantes + `D-1/D-2`.

## Decisões de Design

Detalhes em `research.md`: `D-1` (validação na borda, difere do legado); `D-2` (net exposto como observado — anomalia é achado, não correção).

## Estratégia de Verificação (do documento)

Inspeção: cada elemento canônico traça a `R-n`/`D-n`; sem vocabulário de transporte.
