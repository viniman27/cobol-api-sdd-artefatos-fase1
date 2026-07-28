# Documento de Design — legacy-evidence-account-balance

> Estágio *document-first* (reverse engineering). O "design" é a **arquitetura do documento de evidência**, não de software. A descoberta *full* foi executada e registrada em `research.md`. Seções do template voltadas a implementação são omitidas (`design-principles.md`).

## Visão Geral

O artefato do estágio 3 é um documento de evidência ancorada, organizado por programa e por operação, com registro de ambiguidades e gate. O design otimiza para rastreabilidade `E-n` (âncoras `arquivo:linhas`) e para a separação estrita entre evidência observada, inferência e ambiguidade.

### Objetivos

- consolidar a evidência observável das três operações e do estado, com âncoras
- manter a classificação evidência/inferência/ambiguidade
- ancorar e avaliar A-1 e A-2 e habilitar o estágio 4

### Não-Objetivos

- interpretar intenção de negócio ou nomear regras (`R-n`) — estágio 4
- definir tipos canônicos, contrato ou adaptador

## Arquitetura

### Padrão e Mapa de Fronteiras

Documento com autoridade upstream → evidência por programa → evidência por operação → protocolo/estado → complexidade → ambiguidades → gate (anatomia canônica, `steering/pipeline.md`).

```mermaid
flowchart LR
    S2[Estágio 2 - Seleção aprovada] --> EV[Doc de Evidência - E-n ancorados]
    L[legacy-cobol/ main.cob, operations.cob, data.cob] --> EV
    EV --> G{Gate}
    G -->|Aprovado| S4[Estágio 4 - Semântica]
```

- **Entrada autoritativa**: gates dos estágios 1–2 + o COBOL congelado como fonte de evidência
- **Saída**: evidência `E-n` + ambiguidades ancoradas, consumidas pelo estágio 4

### Alinhamento com Steering

- evidência antes de interpretação (regra de débito como comportamento, não intenção)
- `E-n` e âncoras `arquivo:linhas` (`traceability.md`)
- ambiguidade explícita (`ambiguity-management.md`)

## Fluxos do Sistema

### Fluxo do Gate de Evidência

Herança de autoridade → evidência por programa → evidência por operação → protocolo/estado → complexidade → registro de ambiguidades → gate → (revisão) → entrada no estágio 4.

## Rastreabilidade de Requisitos

| Requisito | Resumo | Seção do artefato realizadora |
| --- | --- | --- |
| 1 | Autoridade upstream e disciplina probatória | Seções 1 + Disciplina de Qualidade |
| 2 | Evidência dos programas-fonte | Seção 2 |
| 3 | Evidência por ramo de operação | Seção 3 |
| 4 | Protocolo de acesso a dados e modelo de saldo | Seção 4 |
| 5 | Fatores de complexidade e regra de saldo negativo | Seção 5 |
| 6 | Registro de ambiguidades e gate | Seção 6 |

## Componentes e Contratos (Seções do Documento)

| Seção | Intenção | Cobre | Entrada | Saída |
| --- | --- | --- | --- | --- |
| 1 | Autoridade e disciplina probatória | R1 | gates 1–2 | classificação + regras de âncora |
| 2 | Evidência dos programas | R2 | `main/operations/data.cob` | inventário + `E-n` estruturais |
| 3 | Evidência por operação | R3 | `operations.cob` | `E-n` de TOTAL/CREDIT/DEBIT |
| 4 | Protocolo e modelo de saldo | R4 | `data.cob`, `main.cob` | `E-n` de READ/WRITE, PIC, despacho |
| 5 | Complexidade + guarda de débito | R5 | leitura completa | `E-n` de complexidade e da guarda |
| 6 | Ambiguidades + gate | R6 | A-1/A-2 | registro ancorado + condição do estágio 4 |

**Contrato de saída para o estágio 4**: conjunto `E-n` ancorado das operações, estado e guarda de débito + A-1/A-2 ancoradas, suficientes para reconstrução semântica.

## Decisões de Design

Detalhes em `research.md`. Resumo:

- **Guarda de débito como evidência, não interpretação** — nomeação de regra reservada ao estágio 4.
- **Numeração `E-n` por âncora** — rastreabilidade estável.
- **Organização por programa e por operação** — separa propriedade e evita dupla atribuição.

## Estratégia de Verificação (do documento)

Verificação por inspeção: cada critério de aceitação mapeia a uma seção; o gate confere cobertura das três operações, do protocolo/estado, da guarda de débito e das ambiguidades ancoradas. Amostragem de `E-n` deve resolver para as linhas citadas em `legacy-cobol/`.
