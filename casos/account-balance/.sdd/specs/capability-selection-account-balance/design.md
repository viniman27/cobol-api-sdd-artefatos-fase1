# Documento de Design — capability-selection-account-balance

> Estágio *document-first* (descoberta leve). O "design" é a **arquitetura do documento de seleção**, não de software. Seções do template voltadas a implementação são omitidas por inaplicabilidade (`design-principles.md`; framework subordinado à lógica de pesquisa).

## Visão Geral

O artefato do estágio 2 é um documento de seleção de capacidade com estrutura seccionada e um gate. O design otimiza para justificativa rastreável, herança de restrições e registro explícito de ambiguidades preliminares — mantendo todas as afirmações comportamentais em nível de hipótese.

### Objetivos

- selecionar e justificar a capacidade account-balance de forma defensável
- definir o escopo de evidência que o estágio 3 deve coletar
- registrar ambiguidades iniciais como itens `A-n`

### Não-Objetivos

- ancorar evidência linha a linha (estágio 3)
- reconstruir semântica ou regras (estágio 4)
- decidir fronteira canônica, contrato ou interface

## Arquitetura

### Padrão e Mapa de Fronteiras

Documento seccionado com gate terminal, seguindo a anatomia canônica (`steering/pipeline.md`): Propósito → Disciplina de Integridade → Autoridade Upstream → seções numeradas → registro de ambiguidades → gate.

```mermaid
flowchart LR
    S1[Estágio 1 - Escopo aprovado] --> SEL[Doc de Seleção - identificação + justificativa + escopo de evidência + ambiguidades]
    L[legacy-cobol/ - operations/data/main.cob] -.hipótese.-> SEL
    SEL --> G{Gate}
    G -->|Aprovado| S3[Estágio 3 - Evidência Legada]
```

- **Entrada autoritativa**: gate aprovado do estágio 1 (escopo + C1–C4)
- **Entrada de hipótese**: leitura preliminar do COBOL congelado
- **Saída**: capacidade justificada + escopo de evidência + registro `A-n`, consumidos pelo estágio 3

### Alinhamento com Steering

- capability-first (fronteira justificada, não assumida de arquivo)
- evidência-antes-de-interpretação (afirmações preliminares, marcadas como hipótese)
- ambiguidade explícita (`ambiguity-management.md`)
- vocabulário de nível de teste

## Fluxos do Sistema

### Fluxo do Gate de Seleção

Herança de autoridade/restrições → identificação da capacidade → justificativa → escopo de evidência → registro de ambiguidades → gate → (revisão humana) → entrada no estágio 3.

## Rastreabilidade de Requisitos

| Requisito | Resumo | Seção do artefato realizadora |
| --- | --- | --- |
| 1 | Autoridade upstream e restrições herdadas | Seção 1 |
| 2 | Identificação da capacidade e operações | Seção 2 |
| 3 | Justificativa de seleção | Seção 3 |
| 4 | Escopo de evidência downstream | Seção 4 |
| 5 | Registro inicial de ambiguidades | Registro de Ambiguidades |

## Componentes e Contratos (Seções do Documento)

| Seção | Intenção | Cobre | Entrada | Saída |
| --- | --- | --- | --- | --- |
| 1 | Autoridade upstream e restrições | R1 | gate do estágio 1 | herança C1–C4 |
| 2 | Identificação da capacidade | R2 | hipótese do COBOL | capacidade + operações + fronteira |
| 3 | Justificativa de seleção | R3 | critérios | seleção defensável + nota institucional |
| 4 | Escopo de evidência downstream | R4 | fontes primárias | alvo de coleta para o estágio 3 |
| Ambiguidades | Registro `A-n` | R5 | leitura preliminar | A-1, A-2 (não-bloqueantes) |

**Contrato de saída para o estágio 3**: capacidade selecionada + fontes primárias priorizadas + alvo de coleta + `A-n` a resolver por evidência.

## Decisões de Design

Detalhes e alternativas em `research.md`. Resumo:

- **Seleção determinada, enquadrada honestamente** — mecanismo de seleção exercitado; espaço de escolha unitário no PoC.
- **Registro de ambiguidades já na seleção** — A-1 e A-2 preliminares, não-bloqueantes.
- **Estrutura seccionada com gate** — rastreabilidade e separação seleção/evidência.

## Estratégia de Verificação (do documento)

Verificação por inspeção: cada critério de aceitação de `requirements.md` mapeia a uma seção (tabela de rastreabilidade); o gate confere identificação, justificativa, escopo de evidência e registro de ambiguidades. Sem teste de software neste estágio.
