# Documento de Design — semantic-validation-auth-code-generation

> Estágio de validação. Estrutura o **plano** e o **relatório**, separados. Vocabulário nível-teste.

## Visão Geral

Plano (propriedades `V-n` ancoradas, oráculos, cobertura, protocolo, exploratório) + relatório (resultados, `DIV-n`, conformidade escopada). Oráculo primário: COBOL real via harness. Validação **por propriedade**.

## Arquitetura

```mermaid
flowchart LR
    S6[Contrato openapi.yaml] --> P[Plano - V-n property-based]
    S7[Adaptador harness] --> P
    P --> X[Execução COBOL real + fuzz]
    X --> R[Relatório - resultados + DIV-n]
```

## Rastreabilidade de Requisitos

| Requisito | Resumo | Elemento |
| --- | --- | --- |
| 1 | Autoridade/integridade | Plano §1 |
| 2 | Oráculos | Plano §2 |
| 3 | Cenários/propriedades | Plano §3 |
| 4 | Cobertura | Plano §4 |
| 5 | Protocolo + exploratório | Plano §5-6 |
| 6 | Relatório | `validation-report.md` |
| 7 | Gate | Gate do relatório |

## Componentes

### Plano
- Oráculos: COBOL real (primário), `E-n`, contrato.
- Propriedades: V-1 formato, V-2 cobertura, V-3 unicidade/colisão.
- Cobertura; protocolo (harness + geração em massa); fuzz/RESTler.

### Relatório
- Resultados por `V-n`; `DIV-n`; conformidade escopada + limitações.

## Estratégia de Verificação
Inspeção: propriedades ancoradas; cobertura honesta; divergências roteadas; vocabulário nível-teste.
