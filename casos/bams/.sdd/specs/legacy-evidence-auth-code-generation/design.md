# Documento de Design — legacy-evidence-auth-code-generation

> Estágio *document-first* (reverse engineering). Arquitetura do documento de evidência. Descoberta *full* em `research.md`.

## Visão Geral

Documento de evidência ancorada, organizado por contrato/dados, algoritmo, propriedades (do teste), complexidade/achados, ambiguidades e gate. Rastreabilidade `E-n`.

### Objetivos

- consolidar evidência ancorada do `createAuthCode` e das propriedades do teste
- manter evidência/inferência/ambiguidade; ancorar A-1/A-2

### Não-Objetivos

- nomear regras/interpretar intenção (estágio 4)

## Arquitetura

```mermaid
flowchart LR
    S2[Estágio 2 - Seleção aprovada] --> EV[Doc de Evidência - E-n]
    L[createAuthCode.cbl + createAuthCodeTest.cbl] --> EV
    EV --> G{Gate}
    G -->|Aprovado| S4[Estágio 4 - Semântica]
```

## Rastreabilidade de Requisitos

| Requisito | Resumo | Seção |
| --- | --- | --- |
| 1 | Autoridade e disciplina | Seção 1 |
| 2 | Estrutura e contrato | Seção 2 |
| 3 | Algoritmo | Seção 3 |
| 4 | Propriedades esperadas (teste) | Seção 4 |
| 5 | Complexidade e candidatos a achado | Seção 5 |
| 6 | Ambiguidades e gate | Seção 6 |

## Componentes (Seções do Documento)

| Seção | Intenção | Cobre |
| --- | --- | --- |
| 1 | Autoridade e disciplina | R1 |
| 2 | Contrato `LINKAGE` + dados | R2 |
| 3 | Algoritmo (seed, random, hex, laço) | R3 |
| 4 | Propriedades P1 (hex) e P2 (cobertura) do teste | R4 |
| 5 | Não-determinismo; colisão de seed; viés de range | R5 |
| 6 | A-1/A-2 + gate | R6 |

**Contrato de saída para o estágio 4**: `E-n` do algoritmo + P1/P2 + A-1/A-2 ancoradas.

## Decisões de Design

Detalhes em `research.md`: algoritmo como evidência; P1/P2 do teste como propriedades esperadas; `E-n`.

## Estratégia de Verificação (do documento)

Inspeção: cada critério mapeia a uma seção; amostra de `E-n` resolve para as linhas de `createAuthCode.cbl`/`createAuthCodeTest.cbl`.
