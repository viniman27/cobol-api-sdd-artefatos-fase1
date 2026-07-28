# Documento de Requisitos — semantic-validation-payroll-processing

## Descrição do Projeto (Entrada)

Estágio 8 (Validação Semântica) do run Payroll. Produzir o **plano** (`semantic-validation-spec.md`) e o **relatório** (`validation-report.md`), separados. Derivar cenários `V-n` ancorados (contrato/`R-n`/`E-n`), com oráculo de **execução do COBOL real** via wrapper; avaliar conformidade em vocabulário de nível de teste; registrar divergências (`DIV-n`) — incl. a confirmação empírica esperada da anomalia de net negativo (A-1); e definir a expansão exploratória (fuzz property-based; RESTler quando houver .NET). Herda os gates dos estágios 6–7.

## Requisitos

> Estágio de validação: **EARS** para cenários. **Vocabulário nível-teste obrigatório**; proibidos "verificado"/"preservação de semântica"/"equivalência". Plano e relatório separados. Cada `V-n` deriva de upstream e nomeia oráculo.

### Requisito 1: Autoridade Upstream e Integridade da Validação

#### Critérios de Aceitação

1. O plano deve citar os gates 6–7 e a declaração de escopo.
2. Cada `V-n` deve derivar de contrato/`R-n`/`E-n`.
3. Conclusões em vocabulário de nível de teste.

### Requisito 2: Inventário de Oráculos

#### Critérios de Aceitação

1. O plano deve inventariar os oráculos; o primário é a **execução do COBOL real** via wrapper (disponível neste run).

### Requisito 3: Cenários (EARS)

#### Critérios de Aceitação

1. Quando um cálculo válido é feito para funcionário existente, gross/tax/net devem ser comparados ao esperado por `R-1..R-4`.
2. Se o funcionário não existe, então o resultado deve ser 404 `EmployeeNotFound`.
3. Se a entrada viola `D-1`, então o resultado deve ser 400 `ValidationError`.
4. Cenários devem exercitar o cálculo (overtime, imposto 10%, net) com valores conhecidos.

### Requisito 4: Cobertura

#### Critérios de Aceitação

1. O plano deve declarar operações/regras exercitadas e não; o net negativo (A-1) deve ser alvo de cenário exploratório.

### Requisito 5: Protocolo e Expansão Exploratória

#### Critérios de Aceitação

1. Ambiente (wrapper + COBOL + seed de `employee.dat`), isolamento, registro.
2. Fuzz property-based sobre o `openapi.yaml`; RESTler quando houver .NET; achados de legado → política de defeitos.

### Requisito 6: Relatório

#### Critérios de Aceitação

1. Resultados por `V-n` (esperado/observado/resultado).
2. Registro `DIV-n` com origem e disposição.
3. Conformidade escopada, nível-teste.

### Requisito 7: Gate e Estado Final

#### Critérios de Aceitação

1. Cobertura, divergências e limitações explícitas.
2. Nenhuma alegação além da evidência; divergências de legado roteadas.
