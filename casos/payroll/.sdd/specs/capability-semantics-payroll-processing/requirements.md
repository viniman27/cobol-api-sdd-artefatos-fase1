# Documento de Requisitos — capability-semantics-payroll-processing

## Descrição do Projeto (Entrada)

Estágio 4 (Semântica) do run Payroll. Reconstruir a semântica da capacidade **payroll-processing** a partir da evidência `E-n`: modelo semântico da operação de cálculo (propósito, pré/pós-condições, efeitos); regras nomeadas (`R-n`: overtime, gross, tax, net); semântica dos dados (salário/valores monetários, pré-condição de funcionário, persistência); e a disposição de A-1 (net negativo) e A-2 (validação ausente). Cada afirmação cita `E-n` ou é inferência rotulada. Herda o gate do estágio 3.

## Requisitos

> Estágio *document-first* de reconstrução semântica; **sem EARS**. Cada afirmação cita `E-n` ou é inferência. Sem vocabulário de interface. Vocabulário de nível de teste.

### Requisito 1: Autoridade Upstream e Integridade Semântica

#### Critérios de Aceitação

1. O documento deve citar o gate do estágio 3 e reafirmar C1–C4.
2. Cada afirmação semântica deve citar `E-n` ou ser inferência rotulada.
3. Sem vocabulário de interface/transporte/implementação.

### Requisito 2: Modelo Semântico da Operação

#### Critérios de Aceitação

1. O documento deve modelar a operação de cálculo de folha: propósito, entradas (significado), pré-condição (funcionário existente), comportamento, pós-condições, saídas (gross/tax/net) e efeitos (persistência).
2. Cada elemento deve citar `E-n`.

### Requisito 3: Regras Semânticas Nomeadas

#### Critérios de Aceitação

1. O documento deve nomear as regras de cálculo (`R-n`): `R-1` overtime (horas × 100,00); `R-2` gross (base + overtime + bônus); `R-3` tax (gross × 10%); `R-4` net (gross − tax − deduções), cada uma com enunciado, escopo e evidência.
2. O documento deve registrar explicitamente a **ausência** de uma regra de proteção contra net negativo (contraste com a regra R-1 do account-balance), como propriedade semântica observada.

### Requisito 4: Semântica dos Dados

#### Critérios de Aceitação

1. O documento deve definir os conceitos monetários (salário-base, overtime, bônus, deduções, gross, tax, net) e seus formatos/validades a partir de `E-n`.
2. O documento deve declarar a pré-condição de funcionário existente e a semântica de persistência (registro por período em `payroll.dat`, C2).

### Requisito 5: Disposição de Ambiguidades

#### Critérios de Aceitação

1. O documento deve dispor A-1 (net negativo; campo sem sinal) com a interpretação adotada e o gatilho de revisão.
2. O documento deve dispor A-2 (validação ausente) com a interpretação adotada e o gatilho de revisão.

### Requisito 6: Gate e Condição de Entrada do Estágio 5

#### Critérios de Aceitação

1. O documento deve conter condições de completude (operação, regras, dados, ambiguidades).
2. O documento deve declarar a condição de entrada do estágio 5, com verificação de rastreabilidade `E-n`.
