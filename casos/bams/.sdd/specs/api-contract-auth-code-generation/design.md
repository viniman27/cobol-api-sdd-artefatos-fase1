# Documento de Design — api-contract-auth-code-generation

> Estágio de contrato. Arquitetura do contrato OpenAPI. Decisão `D-3` em `research.md`.

## Visão Geral

Contrato OpenAPI para `POST /auth-codes`, derivado da fronteira canônica. `AuthCode` com `pattern`; sem promessa de unicidade/uniformidade (`D-1`).

### Objetivos

- superfície OpenAPI da operação de geração
- esquema `AuthCode` (`^[0-9A-F]{6}$`)
- estratégia de propriedades (formato garantido; unicidade/uniformidade não)

### Não-Objetivos

- implementação/adaptador (estágio 7)

## Arquitetura

```mermaid
flowchart TD
    C[Cliente] --> R[POST /auth-codes]
    R --> OK[201 { authCode: ^[0-9A-F]{6}$ }]
```

- **Entrada**: gate do estágio 5 (`AuthCode`, `D-1/D-2`)
- **Saída**: contrato OpenAPI, para o estágio 7

## Rastreabilidade de Requisitos

| Requisito | Resumo | Elemento |
| --- | --- | --- |
| 1 | Autoridade e integridade | Info OpenAPI |
| 2 | Superfície | `POST /auth-codes` (D-3) |
| 3 | Esquema | `AuthCode` pattern |
| 4 | Comportamento (EARS) | operação |
| 5 | Propriedades | descrição (formato sim; unicidade não) |
| 6 | Rastreabilidade e gate | matriz + gate |

## Componentes e Contratos

### Superfície (D-3)

| Método | Rota | Requisição | Respostas |
| --- | --- | --- | --- |
| POST | `/auth-codes` | (vazia) | 201 `{ authCode: AuthCode }` |

### Esquema

- `AuthCode`: `type: string`, `pattern: ^[0-9A-F]{6}$`.

## Decisões de Design

`D-3` `POST /auth-codes` → 201. O contrato expressa `R-1`/`R-2` (pattern); unicidade/uniformidade não são prometidas (`D-1`), verificadas empiricamente no estágio 8.

## Estratégia de Verificação (do documento)

Inspeção: cada critério (incl. EARS) mapeia à operação/esquema; matriz de rastreabilidade a canônico/`R-n`/`D-n`.
