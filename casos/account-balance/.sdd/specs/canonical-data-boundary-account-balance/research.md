# Pesquisa e Decisões de Design — canonical-data-boundary-account-balance

## Sumário

- **Estágio**: 5 — Fronteira Canônica de Dados
- **Escopo de descoberta**: *integration-focused* sobre a semântica do estágio 4; sem pesquisa externa. Decisões de projeto (`D-n`) e definição de tipos canônicos.
- **Achados-chave**:
  - a identidade singleton (C1) exige uma decisão de projeto registrada (`D-1`), com consequências propagadas
  - o saldo canoniza-se como `MonetaryValue` (não-negativo, 2 casas, máx 999999.99)
  - o resultado do débito canoniza-se como tipo discriminado `DebitOutcome` (Aceito/Rejeitado), de `R-1`

## Registro de Pesquisa

### Tópico 1: Decisão do modelo de identidade (D-1)

- **Contexto**: C1 (sem identificador de conta) e a semântica singleton do estágio 4.
- **Achados**: não há chave de conta em nenhum lugar do legado; expor um identificador seria invenção.
- **Decisão (D-1)**: adotar modelo singleton na fronteira canônica — nenhuma entrada de identificador de conta. Consequências propagam aos estágios 6 (sem path/param de conta) e 8 (cenários sem conta).
- **Nota institucional**: no caso institucional, capacidades reais provavelmente terão identificador; `D-1` é específica deste PoC.

### Tópico 2: Tipo `MonetaryValue`

- **Contexto**: E-13 (`PIC 9(6)V99`) e a semântica de saldo (não-negativo, 2 casas).
- **Decisão**: `MonetaryValue` = número não-negativo, exatamente 2 casas decimais, máximo 999999.99.
- **Implicações**: usado em saldo, valor de crédito e valor de débito.

### Tópico 3: Tipo `DebitOutcome`

- **Contexto**: `R-1` produz dois resultados observáveis (aceito/rejeitado).
- **Decisão**: tipo discriminado com variante Aceito (novo saldo) e Rejeitado (saldo inalterado + motivo de fundos insuficientes).
- **Implicações**: a nota de mapeamento orientará o estágio 6 sobre como representar as variantes (sem decidir transporte aqui).

## Avaliação de Padrão de Arquitetura (do documento)

| Opção | Descrição | Forças | Riscos/Limitações | Nota |
| --- | --- | --- | --- | --- |
| Tipos canônicos + decisão de identidade + fronteiras por operação + modelo de resultado | Alinhado à anatomia canônica | Rastreabilidade a `R-n`/`D-n`; base direta para OpenAPI | Volume | Escolhida |
| Esquema único achatado | Um objeto com todos os campos | Simples | Perde a variação de resultado e a decisão de identidade explícita | Rejeitada |

## Decisões de Design

### Decisão: D-1 — Modelo Singleton / Sem Identificador de Conta

- **Contexto**: C1 + semântica de identidade.
- **Escolha**: fronteira canônica sem identificador de conta.
- **Justificativa**: fidelidade ao legado; expor identificador seria invenção não evidenciada.
- **Consequências**: estágios 6 e 8 sem conta; nota de aplicabilidade institucional.

### Decisão: DebitOutcome como tipo discriminado

- **Contexto**: representar `R-1` de forma explícita antes do contrato.
- **Escolha**: variantes Aceito/Rejeitado com guarda.
- **Justificativa**: torna a variação de resultado um elemento de primeira classe, não um efeito colateral.

## Riscos e Mitigações

- Introduzir identificador de conta por hábito — Mitigação: `D-1` explícita.
- Vazar decisão de transporte (status HTTP) — Mitigação: nota de mapeamento adia isso ao estágio 6.
- Perder a variação de resultado do débito — Mitigação: `DebitOutcome` discriminado.

## Referências

- `settings/rules/traceability.md` — `D-n`, mapeamentos canônico↔legado
- `steering/pipeline.md` — decisões vivem onde são tomadas
- `steering/glossary.md` — tipo canônico, decisão de projeto
