# Documento de Design — capability-semantics-payroll-processing

> Estágio *document-first* (reconstrução semântica). Arquitetura do **documento de semântica**. Decisões interpretativas em `research.md`.

## Visão Geral

Estrutura a semântica: modelo da operação de cálculo, regras nomeadas `R-1`..`R-4`, semântica dos dados, disposição de A-1/A-2. Cada afirmação cita `E-n`. Sem vocabulário de interface.

### Objetivos

- modelar a operação com pré/pós-condições e efeitos
- nomear `R-1` overtime, `R-2` gross, `R-3` tax, `R-4` net
- registrar a ausência de guarda de net negativo; dispor A-1/A-2

### Não-Objetivos

- tipos canônicos/contrato (estágios 5–6); validação (decisão downstream)

## Arquitetura

### Padrão e Mapa de Fronteiras

```mermaid
flowchart LR
    S3[Estágio 3 - Evidência E-n] --> SEM[Doc de Semântica - operação + R-1..R-4 + dados]
    SEM --> G{Gate}
    G -->|Aprovado| S5[Estágio 5 - Fronteira Canônica]
```

- **Entrada**: gate do estágio 3 (E-n + A-1/A-2)
- **Saída**: modelo semântico + `R-1..R-4` + ausência-de-guarda + A-1/A-2 dispostas

### Alinhamento com Steering

- semântica antes de interface; regras nomeadas; ambiguidade disposta; vocabulário nível-teste.

## Rastreabilidade de Requisitos

| Requisito | Resumo | Seção |
| --- | --- | --- |
| 1 | Autoridade e integridade | Seção 1 + Disciplina |
| 2 | Modelo da operação | Seção 2 |
| 3 | Regras nomeadas | Seção 3 |
| 4 | Semântica dos dados | Seção 4 |
| 5 | Disposição de ambiguidades | Seção 5 |
| 6 | Gate | Seção 6 |

## Componentes (Seções do Documento)

| Seção | Intenção | Cobre |
| --- | --- | --- |
| 1 | Autoridade e disciplina | R1 |
| 2 | Operação (pré/pós/efeitos) | R2 |
| 3 | `R-1`..`R-4` + ausência de guarda de net negativo | R3 |
| 4 | Conceitos monetários, pré-condição, persistência | R4 |
| 5 | Disposição A-1/A-2 | R5 |
| 6 | Gate | R6 |

**Contrato de saída para o estágio 5**: modelo + `R-1..R-4` + semântica de dados + A-1/A-2 dispostas.

## Decisões de Design

Detalhes em `research.md`: 4 regras nomeadas; ausência de guarda de net negativo como propriedade (não regra inventada); validação como decisão downstream; efeito exato de net negativo como inferência a confirmar no estágio 8.

## Estratégia de Verificação (do documento)

Inspeção: cada critério mapeia a uma seção; o gate confere operação, `R-1..R-4`, dados e disposição de ambiguidades; amostra de claims resolve para `E-n`.
