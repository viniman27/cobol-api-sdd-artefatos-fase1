# Especificação de Validação Semântica (Plano) — Payroll Processing

<!-- PLANO. Resultados em validation-report.md. -->

## Propósito

Plano de validação da capacidade **payroll-processing**: cenários `V-n` ancorados, oráculos e cobertura, para avaliar a **consistência comportamental** do wrapper sobre o COBOL real, para os cenários validados. Sem alegação de verificação/preservação de semântica.

## Disciplina de Integridade da Validação

- Cada `V-n` deriva de contrato/`R-n`/`E-n`; oráculo declarado (execução legada > evidência > contrato).
- Vocabulário de nível de teste; cenários fraseados contra o contrato (`openapi.yaml`).

## Seção 1: Autoridade Upstream e Escopo

- **Contrato** e **Adaptador** de payroll-processing (gates 2026-07-20).
- Em escopo: cálculo (`R-1..R-4`), funcionário inexistente, validação (`D-1`). Exploratório: net negativo (A-1).

## Seção 2: Inventário de Oráculos

| Oráculo | Tipo | Força | Limitações |
| --- | --- | --- | --- |
| Execução do COBOL real (via wrapper) | execução legada | alta | ambiente GnuCOBOL 3.2 |
| Evidência `E-n` | evidência | média-alta | estática |
| Contrato (`openapi.yaml`) | contrato | média | não observa o legado |

## Seção 3: Grupos de Cenários

Funcionário de referência semeado em `employee.dat`: `ID=10001, base=50000.00`.

### Grupo A — Cálculo válido [R-1..R-4]

| ID | Deriva de | Entrada | Esperado (R-1..R-4) | Oráculo |
| --- | --- | --- | --- | --- |
| V-1 | R-1..R-4 | id=10001, dias=22, OT=10, bônus=2000, ded=3000, 01/2026 | gross=53000.00, tax=5300.00, net=44700.00 | COBOL real |
| V-2 | R-1 (overtime) | id=10001, OT=5, bônus=0, ded=0 | overtime=500 → gross=50500.00, tax=5050.00, net=45450.00 | COBOL real |

### Grupo B — Funcionário inexistente [E-6]

| ID | Entrada | Esperado |
| --- | --- | --- |
| V-3 | id=99999 (inexistente) | 404 `EmployeeNotFound` |

### Grupo C — Validação [D-1]

| ID | Entrada | Esperado |
| --- | --- | --- |
| V-4 | dias=40 (>31) | 400 `ValidationError` |
| V-5 | mês=13 | 400 `ValidationError` |
| V-6 | bônus=-100 | 400 `ValidationError` |

### Grupo D — Exploratório: net negativo (A-1)

| ID | Entrada | Comportamento a observar |
| --- | --- | --- |
| V-7 | id com base baixa, deduções > gross−tax | net matematicamente negativo; observar o valor do legado (campo sem sinal) — candidato a `DIV-n` |

## Seção 4: Cobertura

- Exercitado: `R-1..R-4`, funcionário inexistente, validação `D-1`.
- Exploratório: net negativo (A-1).
- Não validado empiricamente aqui: relatórios/holerite (outra capacidade).

## Seção 5: Protocolo de Execução

- Ambiente: wrapper Node→COBOL (login + menu), COBOL compilado do legado congelado; `employee.dat` semeado com o funcionário de referência; diretório isolado por execução.
- Registro: esperado/observado/resultado por `V-n`.

## Seção 6: Expansão Exploratória

- Fuzz property-based sobre `openapi.yaml` (entradas/sequências); foco em provocar o net negativo e explorar validação/overflow.
- RESTler quando houver .NET.
- Achados de legado → `legacy-code-policy.md`.

## Gate do Plano

- [x] Cenários ancorados com oráculos
- [x] Cobertura declarada
- [x] Protocolo e exploratório definidos
- [x] Revisão humana: **Aprovar** (aprovado em 2026-07-20)

Execução → `validation-report.md`.
