# Documento de Design — capability-semantics-account-balance

> Estágio *document-first* (reconstrução semântica). O "design" é a **arquitetura do documento de semântica**, não de software. Decisões interpretativas registradas em `research.md`. Seções de implementação do template omitidas (`design-principles.md`).

## Visão Geral

O artefato do estágio 4 estrutura a semântica da capacidade: modelo por operação, regras nomeadas (`R-n`), semântica dos dados e disposição de ambiguidades. Cada afirmação cita `E-n` ou é inferência rotulada. Nenhum vocabulário de interface.

### Objetivos

- modelar a semântica das três operações com pré/pós-condições e efeitos
- nomear a regra de proteção contra saldo negativo (`R-1`)
- estabelecer a semântica dos dados e dispor A-1/A-2

### Não-Objetivos

- definir tipos canônicos, endpoints, transporte (estágios 5–6)
- decidir adaptador/implementação

## Arquitetura

### Padrão e Mapa de Fronteiras

Documento: autoridade upstream → modelo por operação → regras nomeadas → semântica dos dados → disposição de ambiguidades → gate (anatomia canônica).

```mermaid
flowchart LR
    S3[Estágio 3 - Evidência E-n] --> SEM[Doc de Semântica - operações + R-n + dados]
    SEM --> G{Gate}
    G -->|Aprovado| S5[Estágio 5 - Fronteira Canônica]
```

- **Entrada autoritativa**: gate do estágio 3 (evidência `E-n` + A-1/A-2)
- **Saída**: modelo semântico + `R-1` + semântica de dados + A-1/A-2 dispostas, consumidos pelo estágio 5

### Alinhamento com Steering

- semântica antes de interface; regras nomeadas referenciáveis
- rastreabilidade a `E-n`; inferências rotuladas
- ambiguidade explícita e disposta (`ambiguity-management.md`)

## Fluxos do Sistema

### Fluxo do Gate Semântico

Herança → modelo por operação → nomeação de regras → semântica de dados → disposição de ambiguidades → gate → (revisão) → entrada no estágio 5.

## Rastreabilidade de Requisitos

| Requisito | Resumo | Seção do artefato realizadora |
| --- | --- | --- |
| 1 | Autoridade e integridade semântica | Seção 1 + Disciplina |
| 2 | Modelo semântico das operações | Seção 2 |
| 3 | Regras nomeadas | Seção 3 |
| 4 | Semântica dos dados | Seção 4 |
| 5 | Disposição de ambiguidades | Seção 5 |
| 6 | Gate e entrada do estágio 5 | Seção 6 |

## Componentes e Contratos (Seções do Documento)

| Seção | Intenção | Cobre | Entrada | Saída |
| --- | --- | --- | --- | --- |
| 1 | Autoridade e disciplina | R1 | gate 3 | herança + regras de citação |
| 2 | Modelo por operação | R2 | E-7–E-10 | pré/pós/efeitos por operação |
| 3 | Regras nomeadas | R3 | E-18, E-10 | `R-1` proteção contra saldo negativo |
| 4 | Semântica dos dados | R4 | E-11–E-14, C1/C2 | conceito, identidade, escopo, persistência |
| 5 | Disposição de ambiguidades | R5 | A-1, A-2 | interpretações adotadas |
| 6 | Gate | R6 | seções 2–5 | condição de entrada do estágio 5 |

**Contrato de saída para o estágio 5**: modelo semântico estável + `R-1` + semântica de dados (saldo não-negativo, 2 casas, sessão, singleton) + A-1/A-2 dispostas.

## Decisões de Design

Detalhes em `research.md`. Resumo:

- **`R-1` Proteção contra Saldo Negativo** — nomeada de E-18/E-10; débito aceito vs. rejeitado.
- **A-1 como pré-condição semântica** (READ antes de computar).
- **A-2 como código morto** — autoridade do valor inicial em `DataProgram` (inferência forte).

## Estratégia de Verificação (do documento)

Verificação por inspeção: cada critério mapeia a uma seção; o gate confere modelo por operação, `R-1`, semântica de dados e disposição de ambiguidades. Amostra de claims deve resolver para `E-n` ou carregar rótulo de inferência.
