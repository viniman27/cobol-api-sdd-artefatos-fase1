# Pesquisa e Decisões de Design — canonical-data-boundary-payroll-processing

## Sumário

- **Estágio**: 5 — Fronteira Canônica (run Payroll)
- **Escopo**: *integration-focused* sobre a semântica; decisões `D-n` e tipos.
- **Achados-chave**:
  - a validação é modernização (o legado não valida) → `D-1`
  - o net exposto deve preservar o observado do legado (não "corrigir") → `D-2`
  - três variantes de resultado: sucesso, funcionário não encontrado, erro de validação

## Registro de Pesquisa

### Tópico 1: D-1 — Validação de entrada (modernização)

- **Contexto**: A-2 (legado não valida).
- **Decisão**: a fronteira introduz validação canônica: dias 1–31; horas extras ≥ 0; bônus/deduções ≥ 0; mês 1–12; ano de 4 dígitos; `MonetaryValue` ≥ 0 com 2 casas.
- **Racional**: a modernização deve rejeitar entradas inválidas na borda (fidelidade ao contrato, não ao legado). Nota: difere do legado, que aceitaria.
- **Consequência**: erro de validação vira variante de resultado (estágio 6: provável 400).

### Tópico 2: D-2 — Exposição do net (campo legado sem sinal)

- **Contexto**: A-1 (net negativo não-representável no legado).
- **Decisão**: o net exposto **preserva o valor observado do legado** (não é "corrigido" para negativo). A fronteira **não** introduz um net assinado que reinterprete o cálculo; expõe o que o wrapper obtém do COBOL.
- **Racional**: fidelidade ao comportamento observado; a anomalia é **achado**, não correção (`legacy-code-policy.md`).
- **Consequência**: o estágio 8 documentará a divergência entre o net "matematicamente esperado" e o net observado.

### Tópico 3: Tipos e variantes

- `MonetaryValue`, `PayrollInput`, `PayrollResult`; variantes de resultado: `success`, `employee_not_found`, `validation_error`.

## Decisões de Design

### D-1 — Validação de entrada na fronteira (modernização, difere do legado)
### D-2 — Net exposto como observado (sem corrigir; anomalia = achado)

## Riscos e Mitigações

- "Corrigir" o net na fronteira — Mitigação: `D-2` preserva o observado.
- Tratar validação como regra legada — Mitigação: `D-1` rotulada como modernização.

## Referências

- `settings/rules/legacy-code-policy.md`, `traceability.md`, `validation-principles.md`
