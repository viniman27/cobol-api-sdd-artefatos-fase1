# Documento de Design — pipeline-scope-account-balance

> Estágio *document-first* (descoberta). O "design" aqui é a **arquitetura do documento de escopo**, não de software. Seções do template voltadas a implementação (Data Models físicos, Error Handling, Testing Strategy, Security, Performance, Migration) são omitidas por inaplicabilidade, conforme `design-principles.md` (geração stage-aware; framework subordinado à lógica de pesquisa).

## Visão Geral

O artefato do estágio 1 é um documento de escopo com cinco seções e um gate de completude. O design otimiza para rastreabilidade requisito→seção, herança explícita de restrições e separação entre delimitação (este estágio) e interpretação (estágios seguintes).

### Objetivos

- delimitar fontes, fronteiras e enquadramento de pesquisa desta execução
- registrar restrições conhecidas (C1–C4) para herança downstream
- estabelecer um gate verificável de entrada no estágio 2

### Não-Objetivos

- selecionar/justificar a capacidade em detalhe (estágio 2)
- interpretar comportamento ou reconstruir semântica (estágios 3–4)
- decidir interface, transporte ou implementação

## Arquitetura

### Padrão e Mapa de Fronteiras

Documento seccionado com gate terminal, refletindo a anatomia canônica de artefatos do pipeline (`steering/pipeline.md`): Propósito → Disciplina de Integridade → (o estágio 1 não tem upstream; declara entradas externas) → seções numeradas → gate.

```mermaid
flowchart LR
    L[legacy-cobol/ - fonte congelada, autoritativa] --> S1[Doc de Escopo - 5 seções + gate]
    N[node-accounting-app - referência, NÃO-autoritativa] -.-> S1
    S1 --> G{Gate de completude}
    G -->|Aprovado| S2[Estágio 2 - Seleção de Capacidade]
```

- **Entrada externa autoritativa**: cópia congelada `legacy-cobol/`
- **Entrada externa não-autoritativa**: camada de referência Node.js
- **Saída**: fronteiras, restrições herdáveis (C1–C4) e cadeia de artefatos que o estágio 2 consome

### Alinhamento com Steering

- capability-first e evidência-antes-de-interpretação preservadas (nenhuma afirmação comportamental forte no escopo)
- vocabulário de nível de teste adotado desde o escopo (sem "verificável"/"preservação de semântica")
- legado read-only declarado (C4), consistente com `legacy-code-policy.md`

## Fluxos do Sistema

### Fluxo do Gate de Escopo

Inventário de fontes → declaração de fronteiras → registro de restrições (C1–C4) → notas PoC vs. institucional → gate → (revisão humana) → entrada no estágio 2.

### Sequência de Gates do Pipeline

Cada estágio subsequente herda o gate aprovado do anterior como condição de entrada; este documento inicia a cadeia de autoridade.

## Rastreabilidade de Requisitos

| Requisito | Resumo | Seção do artefato realizadora |
|-----------|--------|-------------------------------|
| 1 | Identificação da camada de fontes | Seção 1 (1.1 programas, 1.2 referência) |
| 2 | Fronteira de capacidade | Seção 2 (2.1–2.4, incl. C1–C4) |
| 3 | Cobertura de estágios e separação | Seção 3 (3.1–3.2) |
| 4 | Contexto de pesquisa e papel do LLM | Seção 4 (4.1–4.3) |
| 5 | Cadeia de artefatos e conclusão | Seção 5 + Gate |

## Componentes e Contratos (Seções do Documento)

| Seção | Intenção | Cobre | Entrada | Saída |
|-------|----------|-------|---------|-------|
| 1 | Inventário de fontes | R1 | `legacy-cobol/`, node ref | tabela de programas, papel da referência |
| 2 | Fronteiras e restrições | R2 | inventário + análise de dependências | operações em/fora de escopo, C1–C4 |
| 3 | Mapa de estágios e separações | R3 | taxonomia do pipeline | sequência de 8 estágios, compromissos |
| 4 | Enquadramento de pesquisa e LLM | R4 | steering (product, research-questions, ai-assistance) | objetivo, restrições, papel do LLM |
| 5 | Cadeia de artefatos e gate | R5 | taxonomia + gate | lista de specs, condições de entrada do estágio 2 |

**Contrato de saída para o estágio 2**: fronteira de capacidade declarada + C1–C4 herdáveis + alvo de evidência implícito, consumidos pela Seleção de Capacidade.

## Decisões de Design

Detalhes e alternativas em `research.md`. Resumo:

- **Estrutura em 5 seções + gate** — rastreabilidade e revisibilidade sobre prosa livre.
- **Referência Node.js não-autoritativa** — preserva a cadeia de autoridade legado→especificação.
- **C1 (ausência de identificador) em primeiro plano** — evita decisão singleton tardia e sem rastreabilidade nos estágios 5–6.
- **Vocabulário de nível de teste desde o escopo** — evita a terminologia forte sinalizada pelo orientador.

## Estratégia de Verificação (do documento)

Verificação por inspeção: cada critério de aceitação de `requirements.md` mapeia a uma seção (tabela de rastreabilidade); o gate lista condições checáveis contra o documento e a cópia congelada `legacy-cobol/`. Não há teste de software neste estágio.
