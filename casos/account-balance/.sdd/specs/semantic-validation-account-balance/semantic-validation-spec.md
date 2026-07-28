# Especificação de Validação Semântica (Plano)

<!-- Este é o PLANO. Os resultados estão em validation-report.md. Não misturar. -->

## Propósito

Este artefato define o plano de validação da capacidade **account-balance**: cenários `V-n` ancorados, oráculos e cobertura, para avaliar a **consistência comportamental** do comportamento modernizado frente ao comportamento legado observado, **para os cenários validados**. Não alega verificação nem preservação de semântica.

## Disciplina de Integridade da Validação

- Cada `V-n` deriva de uma cláusula do contrato, restrição canônica, `R-1` ou `E-n`.
- Cada `V-n` nomeia seu oráculo; ordem de força: execução legada > evidência ancorada > contrato revisado > semântica revisada.
- Vocabulário de nível de teste; **proibidos** "verificado", "preservação de semântica", "equivalência".
- Cenários fraseados contra o contrato (`openapi.yaml`) — transferíveis.

## Seção 1: Autoridade Upstream e Escopo de Validação

### 1.1 Autoridades

- **Contrato de API** (gate 2026-07-20) e **Comportamento do Adaptador** (gate 2026-07-20).

### 1.2 Escopo de Validação

- **Em escopo**: as três operações do contrato, `R-1`, validação de `MonetaryValue`.
- **Fora de escopo**: execução direta do núcleo COBOL (limitação de ambiente — ver Seção 2).

## Seção 2: Inventário de Oráculos

| Oráculo | Tipo | Força | Limitações |
| --- | --- | --- | --- |
| Contrato revisado (`openapi.yaml`) | contrato | média | não observa o legado diretamente |
| Evidência ancorada `E-n` | evidência | média-alta | estática (não runtime) |
| Camada de referência Node.js | referência (rotulada) | baixa | não-autoritativa |
| Execução direta do COBOL | execução legada | alta | **indisponível neste ambiente** |

Nota: o oráculo mais forte (execução legada) não está disponível nesta execução; a validação apoia-se no contrato + evidência, com a referência Node.js rotulada. Limitação explicitada no relatório.

## Seção 3: Grupos de Cenários

### Grupo A — Consulta [§4.1 contrato; E-7]

| ID | Deriva de | Setup | Estímulo | Resultado esperado | Oráculo |
| --- | --- | --- | --- | --- | --- |
| V-1 | §4.1 | saldo = 1000.00 | `GET /balance` | 200 `{ balance: 1000.00 }` | contrato + E-7 |

### Grupo B — Crédito [§4.2; E-8]

| ID | Deriva de | Setup | Estímulo | Resultado esperado | Oráculo |
| --- | --- | --- | --- | --- | --- |
| V-2 | §4.2 | saldo = 1000.00 | `POST /balance/credit {100.00}` | 200 `{ balance: 1100.00 }` | contrato + E-8 |

### Grupo C — Débito aceito [§4.3; R-1; E-9]

| ID | Deriva de | Setup | Estímulo | Resultado esperado | Oráculo |
| --- | --- | --- | --- | --- | --- |
| V-3 | R-1 (aceito) | saldo = 1000.00 | `POST /balance/debit {400.00}` | 200 `DebitAccepted{600.00}` | contrato + R-1 |

### Grupo D — Débito rejeitado [§4.3; R-1; E-10]

| ID | Deriva de | Setup | Estímulo | Resultado esperado | Oráculo |
| --- | --- | --- | --- | --- | --- |
| V-4 | R-1 (rejeitado) | saldo = 100.00 | `POST /balance/debit {500.00}` | 200 `DebitRejected{insufficient_funds}`, estado inalterado | contrato + R-1 + E-10 |

### Grupo E — Validação de `MonetaryValue` [§3; canônico]

| ID | Deriva de | Setup | Estímulo | Resultado esperado | Oráculo |
| --- | --- | --- | --- | --- | --- |
| V-5 | restrições `MonetaryValue` | — | `POST /balance/credit {-5.00}` | 400 `ValidationError` | contrato |
| V-6 | restrições `MonetaryValue` | — | `POST /balance/credit {1.234}` | 400 `ValidationError` | contrato |

## Seção 4: Declaração de Cobertura

| Elemento | Coberto por | Não coberto — razão |
| --- | --- | --- |
| Consulta | V-1 | — |
| Crédito | V-2 | — |
| Débito (R-1 aceito) | V-3 | — |
| Débito (R-1 rejeitado) | V-4 | — |
| Validação `MonetaryValue` | V-5, V-6 | — |
| Execução direta do COBOL | — | toolchain COBOL indisponível (limitação de ambiente) |

Nenhum cenário portador de conformidade depende de ambiguidade aberta (A-1/A-2 já dispostas no estágio 4).

## Seção 5: Protocolo de Execução

- **Ambiente**: adaptador *wrapper* Node→COBOL sobre o legado não modificado (`operationalization/`, GnuCOBOL 3.2). **Executado** em 2026-07-20.
- **Isolamento**: cada cenário parte de uma sessão nova (saldo inicial conhecido = 1000.00); processo COBOL reiniciado por cenário.
- **Registro**: esperado/observado/resultado por `V-n` no relatório (`validation-report.md`).

## Seção 6: Expansão Exploratória

- **RESTler** sobre `openapi.yaml`: fuzzing stateful; sinaliza 500s e problemas via checkers; resultados exploratórios rotulados.
- **Property-based** (opcional): massas de entrada sobre `MonetaryValue`.
- Achados sobre o comportamento legado → política de defeitos (`legacy-code-policy.md`).

## Gate do Plano e Condição de Execução

- [x] Cenários ancorados com oráculos (Seção 3)
- [x] Nenhum cenário de conformidade depende de ambiguidade aberta
- [x] Cobertura declarada honestamente (Seção 4)
- [x] Protocolo e expansão exploratória definidos (Seções 5–6)
- [x] Revisão humana: **Aprovar** (aprovado em 2026-07-20)

A execução empírica (rodar o adaptador + RESTler) depende do passo auxiliar de implementação e do toolchain COBOL; os resultados vão em `validation-report.md`.
