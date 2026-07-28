# Documento de Design — semantic-validation-account-balance

> Estágio de validação. O "design" estrutura o **plano** (`semantic-validation-spec.md`) e o **relatório** (`validation-report.md`), separados. Decisões em `research.md`. Vocabulário de nível de teste (sem "verificação"/"preservação de semântica").

## Visão Geral

O estágio 8 produz dois artefatos: um plano (cenários `V-n` ancorados, oráculos, cobertura, protocolo, expansão exploratória) e um relatório (resultados, divergências `DIV-n`, conformidade escopada). A validação apoia-se no contrato revisado e na evidência, com a limitação de não executar o COBOL diretamente explicitada.

### Objetivos

- cenários `V-n` fraseados contra o contrato, ancorados a montante
- avaliação de conformidade escopada, em vocabulário de nível de teste
- expansão exploratória com RESTler

### Não-Objetivos

- alegar equivalência/preservação de semântica
- corrigir defeitos do legado (apenas reportar)

## Arquitetura

### Padrão e Mapa de Fronteiras

Dois documentos: plano → execução → relatório. O plano deriva do contrato (estágio 6) e do comportamento do adaptador (estágio 7).

```mermaid
flowchart LR
    S6[Contrato openapi.yaml] --> P[Plano - V-n + oráculos + cobertura]
    S7[Comportamento do Adaptador] --> P
    P --> X[Execução + RESTler exploratório]
    X --> R[Relatório - resultados + DIV-n + conformidade escopada]
```

### Alinhamento com Steering

- plano antes de relatório (`validation-principles.md`)
- oráculos ordenados; referência Node.js rotulada
- vocabulário de nível de teste; defeitos legados reportados

## Fluxos do Sistema

### Fluxo de Débito Validado

Cenário débito → executar contra o contrato/referência → comparar ao oráculo → registrar resultado; rejeição = `DebitRejected` com estado inalterado.

## Rastreabilidade de Requisitos

| Requisito | Resumo | Elemento do design |
| --- | --- | --- |
| 1 | Autoridade e integridade | Cabeçalho do plano + disciplina |
| 2 | Inventário de oráculos | Seção de oráculos (plano) |
| 3 | Cenários por operação/regra | Grupos de cenários (plano) |
| 4 | Cobertura | Declaração de cobertura (plano) |
| 5 | Protocolo + exploratório | Protocolo + RESTler (plano) |
| 6 | Relatório | `validation-report.md` |
| 7 | Gate | Gate do relatório |

## Componentes e Contratos

### Plano (`semantic-validation-spec.md`)

- Oráculos: contrato revisado (primário), evidência `E-n`, referência Node.js (rotulada).
- Grupos de cenários: A) consulta, B) crédito, C) débito aceito, D) débito rejeitado (R-1), E) validação de `MonetaryValue`.
- Cobertura: 3 operações + R-1 + validação; não-validado: execução direta do COBOL (limitação de ambiente).
- Protocolo: ambiente, isolamento, registro; expansão exploratória RESTler sobre `openapi.yaml`.

### Relatório (`validation-report.md`)

- Resultados por `V-n` (esperado/observado/resultado).
- Registro `DIV-n` (origem provável, disposição).
- Conformidade escopada + limitações.

## Estratégia de Verificação (do documento)

Verificação por inspeção: cada critério mapeia a uma seção do plano/relatório; o gate confere ancoragem dos cenários, honestidade da cobertura, roteamento de divergências e vocabulário de nível de teste.
