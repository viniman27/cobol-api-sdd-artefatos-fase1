# Documento de Requisitos — legacy-evidence-payroll-processing

## Descrição do Projeto (Entrada)

Estágio 3 (Evidência Legada) do run Payroll. Consolidar a evidência observável da capacidade **payroll-processing** a partir de `payroll.cbl`, com âncoras `arquivo:linhas`, distinguindo evidência/inferência/ambiguidade. Cobrir: pré-condição de funcionário existente; coleta de entradas; fórmulas e taxas do cálculo; persistência; modelo de dados/campos; e documentar como evidência os candidatos a achado (net negativo; validação ausente). Ancorar A-1 e A-2. Herda os gates dos estágios 1–2.

## Requisitos

> Estágio *document-first* de reverse engineering; **sem EARS**. Cada afirmação é evidência observada (com âncora `E-n`), inferência (rotulada) ou ambiguidade (`A-n`). Vocabulário de nível de teste.

### Requisito 1: Autoridade Upstream e Disciplina de Evidência

#### Critérios de Aceitação

1. O documento deve citar os gates dos estágios 1–2 e reafirmar C1–C4.
2. Cada afirmação deve ser classificada como evidência/inferência/ambiguidade.
3. Evidência observada deve carregar âncora `arquivo:linhas`.

### Requisito 2: Evidência de Estrutura e Propriedade

#### Critérios de Aceitação

1. O documento deve inventariar os parágrafos da capacidade e seus papéis, com âncoras (`E-n`).
2. O documento deve atribuir a propriedade primária de cada etapa (pré-condição, coleta, cálculo, persistência, apresentação).

### Requisito 3: Evidência das Etapas da Operação

#### Critérios de Aceitação

1. Pré-condição: `CHECK-EMPLOYEE-EXISTS` lê `employee.dat` e recupera o salário-base (âncora).
2. Coleta: as entradas do período (dias, horas extras, bônus, deduções, mês/ano) via `ACCEPT` (âncoras).
3. Cálculo: `CALCULATE-PAYROLL` — overtime, gross, tax, net (âncoras das fórmulas).
4. Persistência: `SAVE-PAYROLL-RECORD` grava em `payroll.dat` (âncora); apresentação de gross/tax/net.

### Requisito 4: Evidência de Modelo de Dados e Campos

#### Critérios de Aceitação

1. O documento deve evidenciar os campos e formatos (`PIC`) de entrada/cálculo/registro (ex.: `WS-TAX-RATE VALUE 0.10`, `WS-OVERTIME-RATE VALUE 100.00`, `PAY-*`), com âncoras.
2. O documento deve evidenciar o modelo de persistência (arquivos LINE SEQUENTIAL; `OPEN EXTEND`/`WRITE`).

### Requisito 5: Fatores de Complexidade e Candidatos a Achado

#### Critérios de Aceitação

1. O documento deve documentar, como evidência, o I/O de console e a dependência de arquivo.
2. O documento deve documentar, **como comportamento observável** (sem afirmar intenção): a fórmula `net = gross − tax − deductions` **sem guarda** contra net negativo; e a ausência de validação das entradas ("max 31" apenas em prompt).

### Requisito 6: Registro de Ambiguidades e Condição de Entrada do Estágio 4

#### Critérios de Aceitação

1. O documento deve ancorar A-1 (net negativo) e A-2 (validação ausente) e avaliar seu status bloqueante.
2. O documento deve registrar novas ambiguidades encontradas.
3. O documento deve conter um gate com condição de entrada do estágio 4.
