# Documento de Design — capability-selection-payroll-processing

> Estágio *document-first* (descoberta leve). Arquitetura do **documento de seleção**. Seções de implementação omitidas.

## Visão Geral

Documento seccionado + registro de ambiguidades + gate, selecionando e justificando **payroll-processing** entre as capacidades candidatas. Afirmações preliminares.

### Objetivos

- selecionar e justificar payroll-processing de forma defensável
- definir o escopo de evidência para o estágio 3
- registrar A-1 (net negativo) e A-2 (validação de entradas)

### Não-Objetivos

- ancorar evidência linha a linha (estágio 3); reconstruir semântica (estágio 4)

## Arquitetura

### Padrão e Mapa de Fronteiras

```mermaid
flowchart LR
    S1[Estágio 1 - Escopo aprovado] --> SEL[Doc de Seleção - payroll-processing]
    L[payroll.cbl:411-500] -.hipótese.-> SEL
    SEL --> G{Gate}
    G -->|Aprovado| S3[Estágio 3 - Evidência]
```

- **Entrada**: gate do estágio 1 (capacidades candidatas + restrições)
- **Saída**: capacidade justificada + escopo de evidência + `A-n`, para o estágio 3

### Alinhamento com Steering

- capability-first; evidência-antes-de-interpretação; ambiguidade explícita; vocabulário nível-teste.

## Rastreabilidade de Requisitos

| Requisito | Resumo | Seção |
| --- | --- | --- |
| 1 | Autoridade upstream e restrições | Seção 1 |
| 2 | Identificação da capacidade | Seção 2 |
| 3 | Justificativa de seleção | Seção 3 |
| 4 | Escopo de evidência | Seção 4 |
| 5 | Registro de ambiguidades | Registro de Ambiguidades |

## Componentes (Seções do Documento)

| Seção | Intenção | Cobre |
| --- | --- | --- |
| 1 | Autoridade e restrições herdadas | R1 |
| 2 | Identificação (payroll-processing) | R2 |
| 3 | Justificativa + rejeição das demais + nota institucional | R3 |
| 4 | Escopo de evidência downstream | R4 |
| Ambiguidades | A-1 (net negativo), A-2 (validação) | R5 |

**Contrato de saída para o estágio 3**: capacidade + fontes primárias + alvo de coleta + `A-n`.

## Decisões de Design

Detalhes em `research.md`: payroll-processing por ser a capacidade de negócio mais rica; seleção entre alternativas (não determinada); A-1/A-2 preliminares, fortes candidatos a achado de fuzzing.

## Estratégia de Verificação (do documento)

Inspeção: cada critério mapeia a uma seção; o gate confere identificação, justificativa, escopo de evidência e o registro de A-1/A-2.
