# Documento de Requisitos — api-contract-payroll-processing

## Descrição do Projeto (Entrada)

Estágio 6 (Contrato de API) do run Payroll. Derivar da fronteira canônica um contrato **OpenAPI** que exponha a operação `calcularFolha`: superfície (rota/método), esquemas (`MonetaryValue`, `PayrollInput`, `PayrollResult`, erros), contratos de comportamento, estratégia de erros (validação por `D-1`; `employee_not_found`; net exposto como observado por `D-2`) e rastreabilidade. Herda o gate do estágio 5.

## Requisitos

> Estágio de contrato: **EARS apropriado** para comportamento observável. Cada elemento deriva de canônico/`R-n`/`D-n`. Formato OpenAPI. Nível de teste.

### Requisito 1: Autoridade Upstream e Integridade do Contrato

#### Critérios de Aceitação

1. O contrato deve citar o gate do estágio 5 e herdar `D-1`/`D-2`.
2. Cada elemento deve derivar de canônico/`R-n`/`D-n`.
3. O contrato deve ser expresso em OpenAPI.

### Requisito 2: Superfície de Operação

#### Critérios de Aceitação

1. O contrato deve expor a operação de cálculo de folha como `POST /payroll/calculations` (criar um cálculo para um funcionário/período).
2. Onde uma escolha de rota/método não for óbvia, registrar como `D-n`.

### Requisito 3: Esquemas de Tipos

#### Critérios de Aceitação

1. `MonetaryValue` (≥0, 2 casas, máximos por tipo).
2. `PayrollInput` com as validades de `D-1`.
3. `PayrollResult` (gross, tax, net por `D-2`); esquemas de erro (`ValidationError`, `EmployeeNotFound`).

### Requisito 4: Contrato de Comportamento (EARS)

#### Critérios de Aceitação

1. Quando um `PayrollInput` válido é enviado para um funcionário existente, a API deve retornar 200 com `PayrollResult` (gross/tax/net).
2. Se o funcionário não existe, então a API deve retornar 404 `EmployeeNotFound`, sem persistir cálculo.
3. Se o `PayrollInput` viola as validades de `D-1`, então a API deve retornar 400 `ValidationError`.
4. O valor de `net` retornado deve refletir o observado do legado (`D-2`), sem correção pela API.

### Requisito 5: Estratégia de Erros

#### Critérios de Aceitação

1. O contrato deve distinguir: sucesso (200), funcionário inexistente (404), validação (400).
2. As escolhas de status devem ser registradas como `D-n` com racional.

### Requisito 6: Rastreabilidade e Gate

#### Critérios de Aceitação

1. Matriz contrato↔canônico/`R-n`/`D-n`.
2. Gate com condição de entrada do estágio 7.
