# Documento de Design — canonical-data-boundary-auth-code-generation

> Estágio *document-first* de modelagem canônica. Decisões `D-n` em `research.md`. Sem transporte.

## Visão Geral

Estabelece o tipo `AuthCode`, a operação `gerarAuthCode` e as decisões `D-1` (propriedades validáveis vs. não garantidas) e `D-2` (não-determinismo exposto).

### Objetivos

- `AuthCode` = `^[0-9A-F]{6}$`
- operação `gerarAuthCode` (sem entrada → `AuthCode`)
- registrar `D-1` e `D-2`

### Não-Objetivos

- endpoints/métodos/status (estágio 6)

## Arquitetura

```mermaid
flowchart LR
    S4[Estágio 4 - Semântica R-1..R-3 + P2] --> CDB[Fronteira Canônica - AuthCode + D-1/D-2]
    CDB --> G{Gate}
    G -->|Aprovado| S6[Estágio 6 - Contrato OpenAPI]
```

- **Entrada**: gate do estágio 4 (`R-1..R-3` + P2 + A-1/A-2 dispostas)
- **Saída**: `AuthCode` + operação + `D-1/D-2`, para o estágio 6

## Rastreabilidade de Requisitos

| Requisito | Resumo | Seção |
| --- | --- | --- |
| 1 | Autoridade e integridade | Seção 1 |
| 2 | Decisões `D-n` | Seção 2 (D-1, D-2) |
| 3 | Tipo canônico | Seção 3 |
| 4 | Fronteira da operação | Seção 4 |
| 5 | Nota de propriedades | Seção 5 |
| 6 | Gate | Seção 6 |

## Componentes (Seções do Documento)

| Seção | Intenção | Cobre |
| --- | --- | --- |
| 1 | Autoridade e disciplina | R1 |
| 2 | `D-1` validável vs. não garantido; `D-2` não-determinismo | R2 |
| 3 | `AuthCode` (`^[0-9A-F]{6}$`) | R3 |
| 4 | `gerarAuthCode` + mapeamento legado | R4 |
| 5 | Nota: contrato expressa R-1/R-2, não promete unicidade/uniformidade | R5 |
| 6 | Gate | R6 |

**Contrato de saída para o estágio 6**: `AuthCode` + operação + `D-1/D-2` + nota de propriedades.

## Decisões de Design

Detalhes em `research.md`: `D-1` (formato/alfabeto validáveis; cobertura/unicidade não garantidas); `D-2` (não-determinismo exposto).

## Estratégia de Verificação (do documento)

Inspeção: cada elemento traça a `R-n`/`D-n`; sem vocabulário de transporte.
