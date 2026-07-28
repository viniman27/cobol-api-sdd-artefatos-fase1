# Documento de Design — adapter-behavior-payroll-processing

> Estágio de adaptação. Arquitetura do comportamento do adaptador (wrapper sobre o COBOL não modificado). Decisões `D-n` em `research.md`. Legado read-only.

## Visão Geral

Wrapper em 5 camadas (`D-5`) que realiza `POST /payroll/calculations` autenticando e navegando o menu do legado. `R-1..R-4` executam no COBOL; o adaptador traduz. Validação (`D-1`) antes do legado; net observado (`D-2`).

### Objetivos

- realizar o cálculo via wrapper, sem modificar o legado
- distinguir validação / funcionário inexistente / integração
- suíte transferível contra o contrato

### Não-Objetivos

- reimplementar o cálculo em Node; decidir a validação semântica (estágio 8)

## Arquitetura

### Padrão e Mapa de Camadas (D-5)

```mermaid
flowchart TD
    C[Cliente] --> L1[1. Rota POST /payroll/calculations]
    L1 --> L2[2. Validação D-1]
    L2 -->|inválido| E[400 ValidationError]
    L2 -->|válido| L3[3. Adaptador/Mapeador]
    L3 --> L4[4. Binding Node→COBOL - login + navegação de menu]
    L4 --> L5[5. Núcleo COBOL não modificado - CALCULATE-PAYROLL, R-1..R-4]
    L5 -->|Employee not found| NF[404 EmployeeNotFound]
    L5 -->|gross/tax/net| OK[200 PayrollResult - net observado]
    L4 -->|indisponível| I[5xx integração]
```

- **Entrada**: gate do estágio 6 (`openapi.yaml`, `D-1`..`D-4`)
- **Autoridade semântica**: artefatos upstream
- **Saída**: comportamento mapeado + base de cenários para o estágio 8

### Stack e Alinhamento

- Node.js (camadas 1–4); COBOL (camada 5), read-only. Binding dirige login (`admin`/`payroll123`) e o menu (principal → 2). Preparação de ambiente: seed de `employee.dat` + diretório isolado por execução.

## Rastreabilidade de Requisitos

| Requisito | Resumo | Elemento |
| --- | --- | --- |
| 1 | Autoridade e integridade | Autoridade + read-only |
| 2 | Estratégia de adaptação | Wrapper D-5 |
| 3 | Mapeamento | Seção Componentes |
| 4 | Estado e sessão | Modelo de estado (arquivos flat) |
| 5 | Erro e borda | Fluxo + camadas |
| 6 | Notas + suíte | Notas + testes |
| 7 | Gate | Gate |

## Componentes e Contratos

### Mapeamento da Operação (camada 3)

| Contrato | Comportamento legado | Resultado |
| --- | --- | --- |
| `POST /payroll/calculations` | login → menu 2 → `PAYROLL-PROCESSING`: ACCEPT das entradas → `CALCULATE-PAYROLL` → apresentação | `PayrollResult` (gross/tax/net observado) |
| (funcionário inexistente) | "Employee not found!" (`payroll.cbl:420`) | 404 `EmployeeNotFound` |

### Modelo de Estado (arquivos flat, C2)

- pré-condição: funcionário em `employee.dat` (seed de ambiente).
- efeito: cada cálculo anexa a `payroll.dat`.
- isolamento de teste: diretório de trabalho limpo por execução.

### Tratamento de Erros

| Situação | Camada | Resposta |
| --- | --- | --- |
| Entrada inválida (`D-1`) | 2 | 400 `ValidationError` |
| Funcionário inexistente | 5 | 404 `EmployeeNotFound` |
| Binding/legado indisponível | 4/5 | 5xx integração |
| Net anômalo | — | 200 com observado (`D-2`); achado no estágio 8 |

## Estratégia de Testes (transferível)

- suíte contra o contrato (`openapi.yaml`); cenários `V-n` do estágio 8; expansão exploratória (fuzz/RESTler) no estágio 8.

## Notas de Implementação (não-autoritativas)

- 5 camadas; navegação de menu como binding; código e execução são passo do estágio 8.
