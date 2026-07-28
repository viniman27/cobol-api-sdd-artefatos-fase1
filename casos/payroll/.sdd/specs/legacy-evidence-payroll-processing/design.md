# Documento de Design — legacy-evidence-payroll-processing

> Estágio *document-first* (reverse engineering). Arquitetura do **documento de evidência**. Descoberta *full* em `research.md`.

## Visão Geral

Documento de evidência ancorada, organizado por etapa da capacidade (pré-condição, coleta, cálculo, persistência) + modelo de dados + complexidade/achados + ambiguidades + gate. Rastreabilidade `E-n`.

### Objetivos

- consolidar evidência ancorada do cálculo de folha
- manter evidência/inferência/ambiguidade
- ancorar A-1/A-2 e habilitar o estágio 4

### Não-Objetivos

- interpretar intenção / nomear regras (estágio 4)

## Arquitetura

### Padrão e Mapa de Fronteiras

```mermaid
flowchart LR
    S2[Estágio 2 - Seleção aprovada] --> EV[Doc de Evidência - E-n]
    L[payroll.cbl:411-500 + campos] --> EV
    EV --> G{Gate}
    G -->|Aprovado| S4[Estágio 4 - Semântica]
```

- **Entrada**: gates 1–2 + fonte congelada
- **Saída**: `E-n` + A-1/A-2 ancoradas, para o estágio 4

### Alinhamento com Steering

- evidência antes de interpretação; `E-n`/âncoras; ambiguidade explícita.

## Rastreabilidade de Requisitos

| Requisito | Resumo | Seção |
| --- | --- | --- |
| 1 | Autoridade e disciplina | Seção 1 + Disciplina |
| 2 | Estrutura e propriedade | Seção 2 |
| 3 | Etapas da operação | Seção 3 |
| 4 | Modelo de dados e campos | Seção 4 |
| 5 | Complexidade e candidatos a achado | Seção 5 |
| 6 | Ambiguidades e gate | Seção 6 |

## Componentes (Seções do Documento)

| Seção | Intenção | Cobre |
| --- | --- | --- |
| 1 | Autoridade e disciplina probatória | R1 |
| 2 | Parágrafos e propriedade | R2 |
| 3 | Etapas: pré-condição, coleta, cálculo, persistência | R3 |
| 4 | Campos/formatos e persistência | R4 |
| 5 | Complexidade + net negativo (sem guarda/sem sinal) + validação ausente | R5 |
| 6 | Ambiguidades A-1/A-2 + gate | R6 |

**Contrato de saída para o estágio 4**: `E-n` das fórmulas/etapas/dados + A-1/A-2 ancoradas.

## Decisões de Design

Detalhes em `research.md`: fórmulas como evidência; `WS-CALC-NET` sem sinal reforça A-1; numeração `E-n`.

## Estratégia de Verificação (do documento)

Inspeção: cada critério mapeia a uma seção; o gate confere cobertura das etapas, do modelo de dados e das ambiguidades ancoradas; amostra de `E-n` deve resolver para as linhas de `payroll.cbl`.
