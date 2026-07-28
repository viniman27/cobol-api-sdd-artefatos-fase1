# Documento de Requisitos — capability-semantics-auth-code-generation

## Descrição do Projeto (Entrada)

Estágio 4 (Semântica) do run BAMS. Reconstruir a semântica da capacidade **auth-code-generation** a partir da evidência `E-n`: modelo semântico da operação (gerar um código; não-determinismo); regras nomeadas (`R-n`: formato de 6 caracteres; cada caractere é um dígito hex; geração semeada pelo relógio); a **propriedade** de cobertura do range; e a disposição de A-1 (colisão de seed) e A-2 (viés de range). Cada afirmação cita `E-n` ou é inferência. Herda o gate do estágio 3.

## Requisitos

> Estágio *document-first*; **sem EARS**. Cada afirmação cita `E-n` ou é inferência. Sem vocabulário de interface. Nível de teste.

### Requisito 1: Autoridade Upstream e Integridade Semântica

#### Critérios de Aceitação

1. Citar o gate do estágio 3 e reafirmar C1–C4.
2. Cada afirmação cita `E-n` ou é inferência rotulada; sem vocabulário de interface.

### Requisito 2: Modelo Semântico da Operação

#### Critérios de Aceitação

1. Modelar a operação: propósito (produzir um código de autenticação), entradas (nenhuma além da chamada), comportamento (geração), saída (`AuthCode` de 6 chars), efeitos (nenhum estado persistente), e a natureza **não-determinística** (depende do relógio/PRNG).
2. Cada elemento cita `E-n`.

### Requisito 3: Regras e Propriedades Nomeadas

#### Critérios de Aceitação

1. Nomear `R-1` (formato: exatamente 6 caracteres), `R-2` (cada caractere ∈ `0-9A-F`), `R-3` (geração semeada pelo relógio → não-determinística/não-única entre chamadas no mesmo instante), cada uma com enunciado e evidência.
2. Registrar a **propriedade P2** (cobertura do range: idealmente todos os 16 dígitos são alcançáveis) como propriedade esperada — e a **ausência de garantia formal** dela (viés possível), sem afirmar o resultado.

### Requisito 4: Semântica dos Dados

#### Critérios de Aceitação

1. Definir o conceito `AuthCode`: string de 6 caracteres hexadecimais maiúsculos; sem estado persistente.

### Requisito 5: Disposição de Ambiguidades

#### Critérios de Aceitação

1. Dispor A-1 (colisão de seed) com a interpretação adotada e o gatilho de revisão.
2. Dispor A-2 (viés de range) — a distribuição exata é **inferência a confirmar empiricamente** no estágio 8.

### Requisito 6: Gate e Condição de Entrada do Estágio 5

#### Critérios de Aceitação

1. Condições de completude (operação, regras/propriedades, dados, ambiguidades).
2. Condição de entrada do estágio 5, com rastreabilidade `E-n`.
