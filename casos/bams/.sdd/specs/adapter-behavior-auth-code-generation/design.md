# Documento de Design — adapter-behavior-auth-code-generation

> Estágio de adaptação. Arquitetura do comportamento do adaptador (wrapper sobre o subprograma legado não modificado). Decisão `D-4` em `research.md`. Legado read-only.

## Visão Geral

Wrapper em camadas (`D-4`) que realiza `POST /auth-codes` executando um **harness** COBOL que `CALL 'createAuthCode'`. A regra de geração executa no legado; o adaptador traduz. Sem estado; não-determinístico.

### Objetivos

- realizar a geração via harness, sem modificar o núcleo legado
- validar a forma na borda; erro de integração se necessário
- suíte transferível property-based contra o contrato

### Não-Objetivos

- reimplementar a geração em Node; decidir a validação semântica (estágio 8)

## Arquitetura

### Padrão e Mapa de Camadas (D-4)

```mermaid
flowchart TD
    C[Cliente] --> L1[1. Rota POST /auth-codes]
    L1 --> L2[2. Adaptador/Mapeador]
    L2 --> L3[3. Binding Node→COBOL]
    L3 --> L4[4. Harness COBOL - CALL createAuthCode]
    L4 --> L5[5. Núcleo createAuthCode.cbl - NÃO modificado]
    L5 -->|código 6 hex| OK[201 { authCode }]
    L3 -->|indisponível / saída inválida| I[5xx integração]
```

- **Entrada**: gate do estágio 6 (`openapi.yaml`, `D-1`..`D-3`)
- **Autoridade semântica**: artefatos upstream
- **Saída**: comportamento mapeado + base de propriedades para o estágio 8

### Stack e Alinhamento

- Node.js (camadas 1–3); COBOL (camadas 4–5). O harness é compilado **junto** a `createAuthCode.cbl` (não modificado). GnuCOBOL.

## Rastreabilidade de Requisitos

| Requisito | Resumo | Elemento |
| --- | --- | --- |
| 1 | Autoridade e integridade | Autoridade + read-only |
| 2 | Estratégia de adaptação | Wrapper D-4 (harness) |
| 3 | Mapeamento | Seção Componentes |
| 4 | Estado | Sem estado |
| 5 | Erro e borda | Fluxo + camadas |
| 6 | Notas + suíte | Notas + testes |
| 7 | Gate | Gate |

## Componentes e Contratos

### Mapeamento da Operação (camada 2)

| Contrato | Comportamento legado | Resultado |
| --- | --- | --- |
| `POST /auth-codes` | harness `CALL createAuthCode` → `DISPLAY` do código (`createAuthCode.cbl:17-25`) | 201 `{ authCode }` (valor do legado) |

### Modelo de Estado

- **sem estado**: cada geração é independente; seed do relógio no legado; adaptador não gerencia seed.

### Tratamento de Erros

| Situação | Camada | Resposta |
| --- | --- | --- |
| Binding/legado indisponível | 3/4 | 5xx integração |
| Saída fora de `^[0-9A-F]{6}$` | 2 | 5xx integração (não deveria ocorrer; sonda de fidelidade) |
| Propriedades (unicidade/distribuição) | — | não mascaradas; observadas no estágio 8 |

## Estratégia de Testes (transferível, property-based)

- suíte contra o contrato (`openapi.yaml`): propriedades de **formato** (`^[0-9A-F]{6}$`) e **alfabeto** em massa; **sondas** de unicidade (colisão) e cobertura (range) → base dos achados do estágio 8.

## Notas de Implementação (não-autoritativas)

- harness como binding; código/execução são operacionalização do estágio 8; `createAuthCode.cbl` intocado.
