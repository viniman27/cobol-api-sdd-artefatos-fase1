# Documento de Design — semantic-validation-payroll-processing

> Estágio de validação. Estrutura o **plano** (`semantic-validation-spec.md`) e o **relatório** (`validation-report.md`), separados. Vocabulário nível-teste.

## Visão Geral

Dois artefatos: plano (cenários `V-n` ancorados, oráculos, cobertura, protocolo, exploratório) e relatório (resultados, `DIV-n`, conformidade escopada). Oráculo primário: execução do COBOL real via wrapper.

### Objetivos

- cenários `V-n` contra o contrato, ancorados
- conformidade escopada nível-teste
- expansão exploratória (fuzz; RESTler futuro) com confirmação de A-1

### Não-Objetivos

- alegar equivalência/preservação; corrigir o legado

## Arquitetura

```mermaid
flowchart LR
    S6[Contrato openapi.yaml] --> P[Plano - V-n + oráculos]
    S7[Adaptador wrapper] --> P
    P --> X[Execução COBOL real + fuzz]
    X --> R[Relatório - resultados + DIV-n]
```

## Rastreabilidade de Requisitos

| Requisito | Resumo | Elemento |
| --- | --- | --- |
| 1 | Autoridade/integridade | Plano §1 |
| 2 | Oráculos | Plano §2 |
| 3 | Cenários (EARS) | Plano §3 |
| 4 | Cobertura | Plano §4 |
| 5 | Protocolo + exploratório | Plano §5-6 |
| 6 | Relatório | `validation-report.md` |
| 7 | Gate | Gate do relatório |

## Componentes

### Plano

- Oráculos: COBOL real (primário), `E-n`, contrato.
- Grupos: A cálculo válido, B funcionário inexistente, C validação, D exploratório (net negativo).
- Cobertura; protocolo (wrapper + seed); fuzz/RESTler.

### Relatório

- Resultados por `V-n`; `DIV-n`; conformidade escopada + limitações.

## Estratégia de Verificação

Inspeção: cenários ancorados; cobertura honesta; divergências roteadas; vocabulário nível-teste.
