# Documento de Design — capability-selection-auth-code-generation

> Estágio *document-first* (descoberta leve). Arquitetura do documento de seleção.

## Visão Geral

Documento seccionado + registro de ambiguidades + gate, selecionando **auth-code-generation** (`createAuthCode`). Afirmações preliminares.

### Objetivos

- selecionar/justificar auth-code-generation (autocontida, testável, property-based, evita curses)
- definir o escopo de evidência para o estágio 3
- registrar A-1 (colisão de seed) e A-2 (viés de range)

### Não-Objetivos

- ancorar evidência linha a linha (estágio 3); reconstruir semântica (estágio 4)

## Arquitetura

```mermaid
flowchart LR
    S1[Estágio 1 - Escopo aprovado] --> SEL[Doc de Seleção - auth-code-generation]
    L[createAuthCode.cbl + createAuthCodeTest.cbl] -.hipótese.-> SEL
    SEL --> G{Gate}
    G -->|Aprovado| S3[Estágio 3 - Evidência]
```

- **Entrada**: gate do estágio 1 (candidatas + restrições C1 curses)
- **Saída**: capacidade justificada + escopo de evidência + `A-n`, para o estágio 3

## Rastreabilidade de Requisitos

| Requisito | Resumo | Seção |
| --- | --- | --- |
| 1 | Autoridade e restrições | Seção 1 |
| 2 | Identificação | Seção 2 |
| 3 | Justificativa | Seção 3 |
| 4 | Escopo de evidência | Seção 4 |
| 5 | Ambiguidades | Registro de Ambiguidades |

## Componentes (Seções do Documento)

| Seção | Intenção | Cobre |
| --- | --- | --- |
| 1 | Autoridade e restrições | R1 |
| 2 | Identificação (auth-code-generation) | R2 |
| 3 | Justificativa + rejeição das demais + contraste (property-based) | R3 |
| 4 | Escopo de evidência downstream | R4 |
| Ambiguidades | A-1 (colisão de seed), A-2 (viés de range) | R5 |

**Contrato de saída para o estágio 3**: capacidade + fontes (`createAuthCode` + teste) + `A-n`.

## Decisões de Design

Detalhes em `research.md`: auth-code-generation por ser autocontida/property-based e evitar curses; A-1/A-2 preliminares, candidatos a achado de fuzzing.

## Estratégia de Verificação (do documento)

Inspeção: cada critério mapeia a uma seção; o gate confere identificação, justificativa, escopo de evidência e A-1/A-2.
