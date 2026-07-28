# Especificação de Fronteira Canônica de Dados

## Propósito

Este artefato estabelece os significados de dados estáveis e neutros em tecnologia da capacidade **account-balance**, derivados da semântica do estágio 4. É a base direta para o contrato de API (estágio 6). Cada elemento canônico deriva de uma regra semântica (`R-n`) ou de uma decisão de projeto (`D-n`).

## Disciplina de Integridade da Fronteira

- Cada elemento canônico deriva de `R-n`/semântica ou de uma decisão `D-n` rotulada.
- Sem endpoints, métodos HTTP, códigos de status ou serialização (estágio 6).
- Vocabulário de nível de teste; nenhuma alegação de verificação/preservação de semântica.

## Seção 1: Autoridade Upstream e Condição de Entrada

### 1.1 Autoridade Upstream

- **Semântica da Capacidade** (`capability-semantics-account-balance`) — gate aprovado 2026-07-20; fonte de `R-1` e da semântica de dados.

### 1.2 Restrições Herdadas

C1 (sem identificador de conta), C2 (sessão/memória), C3 (I/O de console), C4 (legado read-only) permanecem vinculantes.

## Seção 2: Decisão do Modelo de Identidade

### 2.1 D-1 — Modelo Singleton / Sem Identificador de Conta

- **Decisão**: a fronteira canônica não inclui identificador de conta; a capacidade opera sobre um único saldo global.
- **Racional**: C1 e a semântica de identidade (estágio 4, §4.2) — não há chave de conta no legado; expor um identificador seria invenção não evidenciada.
- **Consequências downstream**:
  - estágio 6: nenhuma rota/param de conta; operações sobre um recurso singleton
  - estágio 8: cenários de validação sem dimensão de conta
- **Nota de aplicabilidade institucional**: no caso institucional, capacidades reais provavelmente terão identificador de conta; `D-1` é específica deste PoC e não deve ser generalizada.

## Seção 3: Tipos Canônicos

### 3.1 MonetaryValue

- **Definição**: valor monetário não-negativo.
- **Restrições de validade**: `>= 0`; exatamente 2 casas decimais; máximo 999999.99.
- **Fonte**: E-13 (`PIC 9(6)V99`) + semântica de dados (§4.1).

### 3.2 DebitOutcome

- **Definição**: tipo discriminado do resultado de um débito.
- **Variantes**:
  - **Aceito**: contém o novo saldo (`MonetaryValue`).
  - **Rejeitado**: saldo inalterado; motivo = fundos insuficientes.
- **Fonte**: `R-1` (Proteção contra Saldo Negativo).

## Seção 4: Fronteiras Canônicas por Operação

### 4.1 Consulta de Saldo

| Elemento | Tipo | Obrig.? | Significado | Mapeamento legado |
| --- | --- | --- | --- | --- |
| (entrada) | — | — | nenhuma | — |
| saldo (saída) | `MonetaryValue` | sim | saldo corrente | `operations.cob:16-18` (E-7) |

### 4.2 Crédito

| Elemento | Tipo | Obrig.? | Significado | Mapeamento legado |
| --- | --- | --- | --- | --- |
| valor (entrada) | `MonetaryValue` | sim | valor a creditar | `operations.cob:22` (E-8) |
| saldo (saída) | `MonetaryValue` | sim | novo saldo | `operations.cob:24-26` (E-8) |

### 4.3 Débito

| Elemento | Tipo | Obrig.? | Significado | Mapeamento legado |
| --- | --- | --- | --- | --- |
| valor (entrada) | `MonetaryValue` | sim | valor a debitar | `operations.cob:30` (E-9) |
| resultado (saída) | `DebitOutcome` | sim | aceito (novo saldo) ou rejeitado | `operations.cob:32-38` (E-9, E-10) |

## Seção 5: Modelo de Resultado de Débito

### 5.1 Variantes e Guarda

- **Guarda (de R-1)**: `saldo_corrente >= valor`.
- **Aceito** (guarda satisfeita): `saldo = saldo_corrente − valor`; retorna variante Aceito com o novo saldo.
- **Rejeitado** (guarda não satisfeita): estado inalterado; retorna variante Rejeitado (fundos insuficientes).

### 5.2 Nota de Mapeamento para o Estágio 6

O estágio 6 deve representar ambas as variantes de `DebitOutcome` na resposta do contrato **sem** tratar a rejeição como erro de transporte — a rejeição é um resultado de negócio válido. A escolha concreta de representação (código de status, corpo) é do estágio 6; aqui apenas se fixa que as duas variantes são de primeira classe.

## Seção 6: Gate de Completude e Condição de Entrada do Estágio 6

### 6.1 Condições de Completude

- [x] `D-1` registrada com racional, consequências e nota institucional (Seção 2) — R2
- [x] `MonetaryValue` e `DebitOutcome` definidos com restrições e fonte (Seção 3) — R3
- [x] Operações delimitadas com entradas/saídas canônicas e mapeamento legado (Seção 4) — R4
- [x] Modelo de resultado de débito com guarda e nota de mapeamento (Seção 5) — R5
- [x] Autoridade upstream e disciplina declaradas (Seção 1 + Disciplina) — R1
- [x] Nenhum vocabulário de transporte presente — R1

### 6.2 Condição de Integridade

- [x] Cada elemento canônico traça a `R-n` (R-1) ou `D-n` (D-1)

### 6.3 Condição de Entrada do Estágio 6

- [x] Revisão humana: **Aprovar** (aprovado em 2026-07-20)

O estágio 6 pode iniciar: condições satisfeitas e revisão humana aprovada.
