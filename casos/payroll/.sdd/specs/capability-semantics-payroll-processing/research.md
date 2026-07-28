# Pesquisa e Decisões de Design — capability-semantics-payroll-processing

## Sumário

- **Estágio**: 4 — Semântica (run Payroll)
- **Escopo de descoberta**: *integration-focused* sobre `E-n`; decisões interpretativas.
- **Achados-chave**:
  - as 4 fórmulas sustentam 4 regras nomeáveis (overtime, gross, tax, net)
  - a **ausência** de guarda de net negativo é uma propriedade semântica (não uma regra a inventar)
  - a validação de entradas é ausente; a semântica assume entradas em faixa, sem afirmar guarda

## Registro de Pesquisa

### Tópico 1: Nomeação das regras de cálculo

- de E-8/E-13 → `R-1` overtime = horas × 100,00
- de E-9 → `R-2` gross = base + overtime + bônus
- de E-10/E-14 → `R-3` tax = gross × 10%
- de E-11 → `R-4` net = gross − tax − deduções

### Tópico 2: Disposição de A-1 (net negativo)

- **Contexto**: E-21 — sem guarda; `WS-CALC-NET` sem sinal.
- **Decisão**: a semântica **não** introduz uma regra de proteção (o legado não a tem). Documenta-se a **ausência** como propriedade e a consequência: net negativo é não-representável no campo, tornando o comportamento uma anomalia latente a observar no estágio 8. Inferência rotulada quanto ao efeito exato (truncamento/valor absoluto), a confirmar empiricamente.
- **Gatilho de revisão**: evidência de guarda em outro caminho.

### Tópico 3: Disposição de A-2 (validação ausente)

- **Contexto**: E-22 — sem validação.
- **Decisão**: a semântica registra que o legado **não valida**; a validação será uma **decisão de projeto** na fronteira/contrato (estágios 5–6), não uma regra do legado. Aqui apenas se documenta a ausência.
- **Gatilho de revisão**: evidência de validação em outro caminho.

## Decisões de Design

### Decisão: 4 regras nomeadas + ausência de guarda como propriedade

- **Escolha**: `R-1`..`R-4`; registrar a ausência de proteção de net negativo explicitamente.
- **Justificativa**: fidelidade ao legado; contraste com o account-balance (que tinha guarda R-1).

### Decisão: validação como decisão downstream, não regra legada

- **Justificativa**: o legado não valida; introduzir validação é modernização (estágio 5/6), rotulada como `D-n`.

## Riscos e Mitigações

- Inventar guarda de net negativo — Mitigação: documentar ausência, não criar regra.
- Afirmar o efeito exato do net negativo — Mitigação: inferência rotulada; confirmar no estágio 8.

## Referências

- `settings/rules/ambiguity-management.md`, `traceability.md`, `validation-principles.md`
