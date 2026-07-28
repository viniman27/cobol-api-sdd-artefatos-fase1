# Documento de Requisitos — canonical-data-boundary-payroll-processing

## Descrição do Projeto (Entrada)

Estágio 5 (Fronteira Canônica) do run Payroll. Derivar da semântica os significados de dados neutros: tipos canônicos (valor monetário; entrada de folha; resultado de folha), fronteira canônica da operação, e as decisões de projeto (`D-n`) sobre validação de entrada (que o legado não faz) e sobre a exposição do net (dado o campo legado sem sinal). Mapeamento para as estruturas legadas. Sem transporte. Herda o gate do estágio 4.

## Requisitos

> Estágio *document-first* de modelagem canônica; **sem EARS**. Cada elemento deriva de `R-n`/semântica ou de `D-n`. Sem endpoints/métodos/status/serialização. Nível de teste.

### Requisito 1: Autoridade Upstream e Integridade da Fronteira

#### Critérios de Aceitação

1. O documento deve citar o gate do estágio 4 e reafirmar C1–C4.
2. Cada elemento canônico deve derivar de `R-n`/semântica ou `D-n`.
3. Sem vocabulário de transporte.

### Requisito 2: Decisões de Projeto

#### Critérios de Aceitação

1. `D-1` — **Validação de entrada como decisão de modernização**: como o legado não valida (A-2), a fronteira introduz validação canônica (faixas: dias, horas, valores, mês); registrar decisão, racional e nota de que difere do legado.
2. `D-2` — **Exposição do net**: dado que o campo legado é sem sinal (A-1), decidir como a fronteira representa o net (ex.: `MonetaryValue` que preserva o valor observado do legado, sem "corrigir"), com racional e consequências para o estágio 8.

### Requisito 3: Tipos Canônicos

#### Critérios de Aceitação

1. `MonetaryValue` (não-negativo, 2 casas, com máximo derivado dos formatos legados) para entradas e componentes.
2. `PayrollInput` (ID, dias, horas extras, bônus, deduções, mês, ano) com validades.
3. `PayrollResult` (gross, tax, net) — com o net conforme `D-2`.

### Requisito 4: Fronteira Canônica da Operação

#### Critérios de Aceitação

1. A operação `calcularFolha` deve ter entradas/saídas canônicas mapeadas às estruturas legadas (âncoras).
2. A pré-condição de funcionário existente deve ser representada (resultado "funcionário não encontrado").

### Requisito 5: Modelo de Resultado

#### Critérios de Aceitação

1. O documento deve modelar o resultado (sucesso com `PayrollResult`; ou "funcionário não encontrado"; ou erro de validação por `D-1`).
2. Nota de mapeamento para o estágio 6 (representação das variantes).

### Requisito 6: Gate e Condição de Entrada do Estágio 6

#### Critérios de Aceitação

1. Condições de completude (tipos, operação, variantes, `D-n`).
2. Condição de entrada do estágio 6 com rastreabilidade a `R-n`/`D-n`.
