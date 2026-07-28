# Achados de Legado — Operacionalização Payroll (estágio 8)

Achados expostos pela suíte transferível e pelo fuzz property-based sobre o `openapi.yaml`, executados contra o adaptador que dirige o **COBOL não modificado** (login + navegação de menu). Conforme `settings/rules/legacy-code-policy.md`: **reportar, não corrigir**.

Fuzz: **0 violações de contrato**.

> **Escopo probatório e orçamento (revisão 2026-07-27).** "0 violações de contrato" significa que nenhuma resposta saiu do envelope declarado pelo `openapi.yaml`. Como o harness, o contrato e o adaptador vêm do mesmo pipeline, é **autoconsistência de schema**, não atestação independente de fidelidade. Orçamento da campanha: 60 operações. Contagens brutas de achados **não são comparáveis** entre casos com orçamentos ou unidades diferentes.


## DIV-1 — Net negativo exposto como valor absoluto (grave)

- **Sintoma**: quando `net = gross − tax − deductions` seria negativo, o legado exibe o **valor absoluto** (positivo), não o negativo. Confirmado empiricamente (fuzz, 3/3 casos de net negativo):
  - deduções 68346.31 → net matemático −12734.07 → **observado 12734.07**
  - deduções 64578.66 → net matemático −14766.97 → **observado 14766.97**
  - deduções 57687.43 → net matemático −7447.18 → **observado 7447.18**
- **Origem**: `CALCULATE-PAYROLL` sem guarda (`payroll.cbl:481-482`) + `WS-CALC-NET PIC 9(7)V99` **sem sinal** (`:67`).
- **Gravidade**: alta — um salário líquido que deveria ser negativo (deduções excedem o líquido) é silenciosamente apresentado como um valor **positivo** (o oposto do correto). Mais perigoso que uma simples rejeição.
- **Disposição**: **reportar** (não corrigir). Uma reimplementação atrás do mesmo contrato exporia o sinal correto — e a suíte transferível detectaria a diferença.

## Nota semântica — Truncamento do imposto (não é defeito)

- O COBOL `COMPUTE WS-CALC-TAX = WS-CALC-GROSS * WS-TAX-RATE` **sem `ROUNDED`** **trunca** para 2 casas (não arredonda). Não é defeito: é a convenção de cálculo do legado.
- **Relevância**: uma reimplementação ingênua que **arredondasse** (round-half) divergiria em até 0,01. A suíte/fuzz, ao modelar a convenção correta (truncamento), distingue a convenção legítima do defeito real (DIV-1). Ilustra por que a fidelidade de convenções importa na migração.

## Relevância para a pesquisa

- Cenários projetados (V-1..V-6) passam 7/7: consistência no escopo desenhado.
- O fuzzing expôs a anomalia grave de net negativo — **contraste direto** com o account-balance: lá havia a regra R-1 (guarda contra saldo negativo); aqui a **ausência** dessa guarda + campo sem sinal produz um resultado silenciosamente incorreto. Excelente eixo comparativo para a qualificação.
