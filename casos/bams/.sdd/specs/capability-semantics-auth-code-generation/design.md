# Documento de Design — capability-semantics-auth-code-generation

> Estágio *document-first* (reconstrução semântica). Arquitetura do documento de semântica. Decisões em `research.md`.

## Visão Geral

Estrutura a semântica: modelo da operação de geração, regras/propriedades nomeadas (`R-1..R-3`, P2), semântica do dado `AuthCode`, disposição de A-1/A-2. Cada afirmação cita `E-n`. Sem vocabulário de interface.

### Objetivos

- modelar a operação (não-determinística, sem estado)
- nomear `R-1` formato, `R-2` alfabeto hex, `R-3` não-determinismo; registrar P2 (cobertura) sem garantia
- dispor A-1 (colisão) e A-2 (viés)

### Não-Objetivos

- tipos canônicos/contrato (estágios 5–6)

## Arquitetura

```mermaid
flowchart LR
    S3[Estágio 3 - Evidência E-n] --> SEM[Doc de Semântica - operação + R-1..R-3 + P2]
    SEM --> G{Gate}
    G -->|Aprovado| S5[Estágio 5 - Fronteira Canônica]
```

- **Entrada**: gate do estágio 3 (E-n + A-1/A-2)
- **Saída**: modelo + `R-1..R-3` + P2 + A-1/A-2 dispostas

## Rastreabilidade de Requisitos

| Requisito | Resumo | Seção |
| --- | --- | --- |
| 1 | Autoridade e integridade | Seção 1 + Disciplina |
| 2 | Modelo da operação | Seção 2 |
| 3 | Regras e propriedades | Seção 3 |
| 4 | Semântica do dado | Seção 4 |
| 5 | Disposição de ambiguidades | Seção 5 |
| 6 | Gate | Seção 6 |

## Componentes (Seções do Documento)

| Seção | Intenção | Cobre |
| --- | --- | --- |
| 1 | Autoridade e disciplina | R1 |
| 2 | Operação (não-determinística, sem estado) | R2 |
| 3 | `R-1` formato, `R-2` hex, `R-3` não-determinismo; P2 cobertura sem garantia | R3 |
| 4 | `AuthCode` (6 chars hex) | R4 |
| 5 | Disposição A-1 (unicidade não garantida), A-2 (distribuição a observar) | R5 |
| 6 | Gate | R6 |

**Contrato de saída para o estágio 5**: modelo + `R-1..R-3` + P2 + A-1/A-2 dispostas.

## Decisões de Design

Detalhes em `research.md`: regras de propriedade (não de valor); ausência de garantia de unicidade (A-1) e de distribuição (A-2); confirmação empírica no estágio 8.

## Estratégia de Verificação (do documento)

Inspeção: cada critério mapeia a uma seção; amostra de claims resolve para `E-n`.
