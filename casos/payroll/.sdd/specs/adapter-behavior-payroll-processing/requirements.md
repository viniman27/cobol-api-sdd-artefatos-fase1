# Documento de Requisitos — adapter-behavior-payroll-processing

## Descrição do Projeto (Entrada)

Estágio 7 (Comportamento do Adaptador) do run Payroll. Especificar o *wrapper* que conecta o contrato ao legado **não modificado**: login (`admin`/`payroll123`), navegação de menu (principal → 2 Payroll Processing), envio de entradas, parsing de gross/tax/net e do caminho "Employee not found!"; validação na borda (`D-1`) antes do legado; net exposto como observado (`D-2`); e a suíte transferível contra o contrato. Herda o gate do estágio 6.

## Requisitos

> Estágio de adaptação: **EARS apropriado**. O adaptador realiza o contrato; não o reinterpreta. Legado **read-only** (`legacy-code-policy.md`); regras executam no COBOL. Nível de teste.

### Requisito 1: Autoridade Upstream e Integridade do Adaptador

#### Critérios de Aceitação

1. O documento deve citar o gate do estágio 6 e `D-1`..`D-4` vinculantes.
2. O adaptador não deve reinterpretar o contrato; desvios viram `D-n`/revisão.
3. O núcleo COBOL é read-only; regras (`R-1..R-4`) executam no legado.

### Requisito 2: Estratégia de Adaptação

#### Critérios de Aceitação

1. O documento deve declarar o *wrapper* em camadas sobre o COBOL não modificado, com binding que **faz login e navega o menu** até o módulo de folha.
2. Preparação de ambiente (garantir o funcionário em `employee.dat`; harness; binding) é permitida e distinta de modificação de código.
3. Autoridade semântica: prevalecem os artefatos upstream.

### Requisito 3: Mapeamento de Comportamento

#### Critérios de Aceitação

1. Quando `POST /payroll/calculations` recebe entrada válida para funcionário existente, o adaptador deve dirigir o legado (login → menu 2 → entradas) e retornar `PayrollResult` (gross/tax/net do legado).
2. Se o legado responde "Employee not found!", então o adaptador deve retornar 404 `EmployeeNotFound`.
3. O `net` retornado deve ser o valor observado do legado (`D-2`), sem correção.

### Requisito 4: Modelo de Estado e Sessão

#### Critérios de Aceitação

1. O documento deve tratar a persistência em arquivos flat (C2): cada cálculo é anexado a `payroll.dat`; o funcionário deve existir em `employee.dat` (pré-condição).
2. O documento deve descrever o isolamento de teste (ambiente controlado de arquivos por execução).

### Requisito 5: Comportamento de Erro e de Borda

#### Critérios de Aceitação

1. Quando a entrada viola `D-1`, o adaptador deve retornar 400 `ValidationError` **sem** invocar o legado.
2. Se o binding/legado está indisponível, então o adaptador deve retornar um erro de integração controlado.
3. O adaptador não deve mascarar defeitos do legado (ex.: net anômalo); qualquer resposta deliberada = `D-n`.

### Requisito 6: Notas de Implementação e Suíte Transferível

#### Critérios de Aceitação

1. Notas não-autoritativas (camadas; navegação de menu como binding).
2. A suíte de testes deve ser fraseada contra o contrato (`openapi.yaml`), transferível.

### Requisito 7: Gate e Condição de Entrada do Estágio 8

#### Critérios de Aceitação

1. Condições de completude (mapeamento, estado, erros, não-reinterpretação).
2. Condição de entrada do estágio 8 (mapeamentos suficientes para cenários `V-n`).
