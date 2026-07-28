# Documento de Design — api-contract-account-balance

> Estágio de contrato. O "design" é a **arquitetura do contrato de API** (superfície OpenAPI), derivada da fronteira canônica. Decisões de transporte `D-n` em `research.md`. Sem código de implementação (estágio 7).

## Visão Geral

O artefato do estágio 6 é um contrato de API em OpenAPI que expõe as três operações sobre um recurso de saldo singleton. Cada elemento deriva de canônico/`R-n`/`D-n`. A rejeição de débito é resultado de negócio (HTTP 200), não erro.

### Objetivos

- superfície OpenAPI mínima e rastreável para consulta/crédito/débito
- esquemas `MonetaryValue`, `DebitOutcome`, erro de validação
- estratégia de erros que separa negócio de transporte

### Não-Objetivos

- implementação/adaptador (estágio 7)
- persistência, framework, binding (estágio 7)

## Arquitetura

### Padrão e Mapa de Fronteiras

Recurso singleton `balance` com três operações; `DebitOutcome` no corpo da resposta de débito.

```mermaid
flowchart LR
    S5[Estágio 5 - Fronteira Canônica] --> API[Contrato OpenAPI - GET /balance, POST /balance/credit, POST /balance/debit]
    API --> G{Gate}
    G -->|Aprovado| S7[Estágio 7 - Adaptador]
```

- **Entrada autoritativa**: gate do estágio 5 (`D-1`, `MonetaryValue`, `DebitOutcome`)
- **Saída**: contrato OpenAPI + estratégia de erros, consumidos pelo estágio 7

### Stack e Alinhamento

- **Formato**: OpenAPI (preferido, `steering/tech.md`)
- **D-1** herdada: recurso singleton, sem identificador de conta
- vocabulário de nível de teste

## Fluxos do Sistema

### Fluxo de Débito (aceito vs. rejeitado)

```mermaid
flowchart TD
    D[POST /balance/debit valor] --> V{valor válido?}
    V -->|não| E[400 erro de validação]
    V -->|sim| R{saldo >= valor? R-1}
    R -->|sim| A[200 DebitOutcome Aceito - novo saldo]
    R -->|não| J[200 DebitOutcome Rejeitado - fundos insuficientes]
```

## Rastreabilidade de Requisitos

| Requisito | Resumo | Elemento do contrato |
| --- | --- | --- |
| 1 | Autoridade e integridade | Cabeçalho + info OpenAPI |
| 2 | Superfície de operações | 3 rotas (D-2) |
| 3 | Esquemas de tipos | `MonetaryValue`, `DebitOutcome`, `ValidationError` |
| 4 | Contratos por operação | operações GET/POST |
| 5 | Estratégia de erros | status por categoria (D-3) |
| 6 | Rastreabilidade e gate | matriz + gate |

## Componentes e Contratos

### Superfície de Operações (D-2)

| Método | Rota | Requisição | Resposta | Erros | Fonte |
| --- | --- | --- | --- | --- | --- |
| GET | `/balance` | — | 200 `{ balance: MonetaryValue }` | — | E-7 |
| POST | `/balance/credit` | `{ amount: MonetaryValue }` | 200 `{ balance: MonetaryValue }` | 400 validação | E-8 |
| POST | `/balance/debit` | `{ amount: MonetaryValue }` | 200 `DebitOutcome` | 400 validação | R-1, E-9/E-10 |

### Esquemas

- **`MonetaryValue`**: número, `minimum: 0`, `multipleOf: 0.01`, `maximum: 999999.99`.
- **`DebitOutcome`**: objeto discriminado por `status`:
  - `accepted` → `{ status, newBalance: MonetaryValue }`
  - `rejected` → `{ status, reason: "insufficient_funds" }`
- **`ValidationError`**: `{ error: "validation_error", details }`.

### Estratégia de Erros (D-3)

| Categoria | Condição | Status | Corpo | Fonte |
| --- | --- | --- | --- | --- |
| Sucesso (consulta/crédito) | operação aplicada | 200 | saldo | E-7/E-8 |
| Resultado de débito | aceito ou rejeitado | 200 | `DebitOutcome` | R-1 |
| Erro de validação | entrada inválida | 400 | `ValidationError` | canônico |

## Decisões de Design

Detalhes em `research.md`. Resumo:

- **D-2** — rotas singleton (`GET /balance`, `POST /balance/credit`, `POST /balance/debit`).
- **D-3** — rejeição de débito = HTTP 200 com `DebitOutcome.Rejeitado` (resultado de negócio).

## Estratégia de Verificação (do documento)

Verificação por inspeção: cada critério (incl. EARS) mapeia a uma operação/esquema; o gate confere cobertura das 3 operações, dos tipos e da estratégia de erros, e a matriz de rastreabilidade a canônico/`R-n`/`D-n`.
