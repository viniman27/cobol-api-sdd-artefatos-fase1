# Documento de Design — adapter-behavior-account-balance

> Estágio de adaptação. O "design" é a **arquitetura de comportamento do adaptador** (wrapper sobre o COBOL não modificado), subordinada ao contrato. Decisões `D-n` em `research.md`. Legado read-only (`legacy-code-policy.md`).

## Visão Geral

O adaptador é um *wrapper* em cinco camadas que realiza o contrato do estágio 6 executando o núcleo COBOL não modificado por binding Node→COBOL. A regra `R-1` executa no legado; o adaptador traduz entradas/saídas entre o contrato e o legado.

### Objetivos

- realizar as três operações do contrato via wrapper, sem modificar o legado
- distinguir validação, rejeição de negócio e falha de integração
- produzir uma suíte de testes fraseada contra o contrato (transferível)

### Não-Objetivos

- reimplementar a lógica de negócio em Node (violaria legado read-only)
- decidir a validação semântica (estágio 8)

## Arquitetura

### Padrão e Mapa de Camadas (D-4)

```mermaid
flowchart TD
    C[Cliente] --> L1[1. Rota HTTP - contrato OpenAPI]
    L1 --> L2[2. Validação de esquema - MonetaryValue]
    L2 -->|inválido| E[400 ValidationError]
    L2 -->|válido| L3[3. Adaptador/Mapeador contrato↔legado]
    L3 --> L4[4. Binding Node→COBOL]
    L4 --> L5[5. Núcleo COBOL não modificado - OperationsProgram/DataProgram, R-1]
    L5 --> L3
    L4 -->|indisponível| I[5xx erro de integração]
```

- **Entrada autoritativa**: gate do estágio 6 (`openapi.yaml`, `D-1`/`D-2`/`D-3`)
- **Autoridade semântica**: artefatos upstream; o adaptador não redefine o contrato
- **Saída**: comportamento mapeado + base de cenários para o estágio 8

### Stack e Alinhamento

- **Runtime**: Node.js (camadas 1–4); **legado**: COBOL (camada 5), read-only
- **Binding**: Node→COBOL (execução do núcleo). Se a camada de referência Node.js for usada no lugar do COBOL, é rotulada como referência não-autoritativa.

## Fluxos do Sistema

### Débito (com R-1 no legado)

Validação (camada 2) → adaptador (3) → binding (4) → DEBIT no legado (5): guarda `R-1`; aceito → WRITE + novo saldo; rejeitado → saldo inalterado → adaptador traduz para `DebitAccepted`/`DebitRejected` (200).

## Rastreabilidade de Requisitos

| Requisito | Resumo | Elemento do design |
| --- | --- | --- |
| 1 | Autoridade e integridade | Autoridade semântica + legado read-only |
| 2 | Estratégia de adaptação | Wrapper D-4 |
| 3 | Mapeamentos por operação | Seção Componentes (por operação) |
| 4 | Estado e sessão | Modelo de estado |
| 5 | Erro e borda | Fluxo + camadas 2/4/5 |
| 6 | Notas de implementação + suíte | Notas + estratégia de teste |
| 7 | Gate | Gate do artefato |

## Componentes e Contratos

### Mapeamentos por Operação (camada 3)

| Operação do contrato | Comportamento legado | Ponto de `R-1` | Resultado |
| --- | --- | --- | --- |
| `GET /balance` | TOTAL: READ + retorna saldo | — | `{ balance }` |
| `POST /balance/credit` | CREDIT: READ→ADD→WRITE | — | `{ balance }` (novo) |
| `POST /balance/debit` | DEBIT: READ→guarda→(SUBTRACT+WRITE \| rejeita) | camada 5 (legado) | `DebitAccepted` \| `DebitRejected` |

### Modelo de Estado

- escopo de sessão (C2): estado em memória do legado durante a sessão; sem persistência
- inicialização consistente com `DataProgram.STORAGE-BALANCE` (valor inicial autoritativo; A-2)

### Tratamento de Erros

| Situação | Camada | Resposta |
| --- | --- | --- |
| Entrada inválida | 2 (antes do legado) | 400 `ValidationError` |
| Débito rejeitado (`R-1`) | 5 (legado) | 200 `DebitRejected` |
| Binding/núcleo indisponível | 4/5 | 5xx erro de integração controlado |
| Defeito do legado | — | reportar; resposta deliberada = `D-n` |

## Estratégia de Testes (transferível)

- suíte fraseada **contra o contrato** (`openapi.yaml`), não contra internals do adaptador — reutilizável por uma futura reimplementação atrás da mesma API
- cobre as três operações, aceito/rejeitado do débito, validação e erro de integração
- base para os cenários `V-n` do estágio 8; expansão exploratória (RESTler) no estágio 8

## Notas de Implementação (não-autoritativas)

- estrutura em 5 camadas; cada uma testável isoladamente
- o binding concreto e a biblioteca de execução COBOL são escolhas de implementação, subordinadas ao contrato
