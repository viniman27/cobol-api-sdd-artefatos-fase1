# Documento de Requisitos — semantic-validation-account-balance

## Descrição do Projeto (Entrada)

Estágio 8 do pipeline (Validação Semântica). Produzir o **plano** de validação (`semantic-validation-spec.md`) e o **relatório** (`validation-report.md`), separados. Derivar cenários `V-n` ancorados aos elementos upstream (cláusulas do contrato, restrições canônicas, `R-1`, evidência `E-n`), com oráculos declarados; avaliar conformidade em vocabulário de nível de teste (consistência comportamental para os cenários validados), sem alegar verificação ou preservação de semântica; registrar divergências (`DIV-n`); e definir a expansão exploratória (RESTler sobre o `openapi.yaml`, property-based). Herda a autoridade dos gates aprovados dos estágios 6 e 7.

## Requisitos

> Estágio de validação: **EARS apropriado** para cenários. **Disciplina de vocabulário (obrigatória)**: nível de teste — "consistência comportamental para os cenários validados", "conformidade ao contrato"; **proibidos** "verificado", "preservação de semântica", "equivalência" (`validation-principles.md`). Plano e relatório são artefatos separados. Cada cenário `V-n` deriva de um elemento upstream e nomeia seu oráculo.

### Requisito 1: Autoridade Upstream e Integridade da Validação

**Objetivo:** Como pesquisador, quero a validação ancorada e honesta, para que as alegações não excedam a evidência.

#### Critérios de Aceitação

1. O plano deve citar os gates aprovados dos estágios 6 e 7 e a declaração de escopo de validação.
2. Cada cenário `V-n` deve derivar de uma cláusula do contrato, restrição canônica, `R-1` ou `E-n`.
3. As conclusões devem usar vocabulário de nível de teste; termos de garantia formal são proibidos.

### Requisito 2: Inventário de Oráculos

**Objetivo:** Como pesquisador, quero os oráculos explícitos, para ponderar a força das evidências.

#### Critérios de Aceitação

1. O plano deve inventariar os oráculos disponíveis (execução legada, evidência ancorada, contrato revisado, semântica revisada) com força e limitações.
2. Oráculos baseados apenas na camada de referência Node.js devem ser rotulados e ter peso menor.

### Requisito 3: Cenários por Operação e Regra

**Objetivo:** Como pesquisador, quero cenários que exercitem as operações e `R-1`, para avaliar consistência comportamental.

#### Critérios de Aceitação

1. Quando uma consulta é executada sobre saldo conhecido, o resultado deve ser comparado ao saldo esperado (oráculo declarado).
2. Quando um crédito válido é executado, o novo saldo deve ser comparado ao esperado.
3. Quando um débito com saldo suficiente é executado, o resultado deve ser `DebitAccepted` com o novo saldo esperado.
4. Se um débito excede o saldo, então o resultado deve ser `DebitRejected` com estado inalterado.
5. Se um valor monetário é inválido, então a resposta deve ser um erro de validação.

### Requisito 4: Declaração de Cobertura

**Objetivo:** Como pesquisador, quero cobertura honesta, para que o não-validado seja escopo, não omissão.

#### Critérios de Aceitação

1. O plano deve declarar quais operações e regras são exercitadas e quais não são, com razão.
2. Cenários que dependam de ambiguidade aberta devem ser excluídos ou marcados como exploratórios (não portadores de conformidade).

### Requisito 5: Protocolo de Execução e Expansão Exploratória

**Objetivo:** Como pesquisador, quero um protocolo reprodutível e a expansão exploratória definida.

#### Critérios de Aceitação

1. O plano deve descrever o ambiente, o isolamento/ordem e como as observações são registradas.
2. O plano deve definir a expansão exploratória: **RESTler** sobre o `openapi.yaml` (fuzzing stateful) e, opcionalmente, property-based; resultados exploratórios rotulados como tais.
3. Achados de fuzzing sobre o comportamento legado devem ser roteados para a política de defeitos (`legacy-code-policy.md`).

### Requisito 6: Relatório de Validação

**Objetivo:** Como pesquisador, quero um relatório escopado, para sustentar a alegação de conformidade da qualificação.

#### Critérios de Aceitação

1. O relatório deve registrar, por cenário `V-n`, o esperado, o observado e o resultado.
2. O relatório deve conter um registro de divergências `DIV-n` com origem provável e disposição (corrigir na camada de modernização / reportar defeito legado / aceitar com justificativa / escalar upstream).
3. A avaliação de conformidade deve ser escopada aos cenários executados, aos oráculos usados e às divergências, em vocabulário de nível de teste.

### Requisito 7: Gate e Estado Final da Execução

**Objetivo:** Como pesquisador, quero um gate final, para encerrar a execução de forma defensável.

#### Critérios de Aceitação

1. O relatório deve declarar cobertura, divergências e limitações de forma explícita.
2. O gate deve exigir que nenhuma alegação exceda a evidência e que divergências de origem upstream/legada sejam roteadas corretamente.
