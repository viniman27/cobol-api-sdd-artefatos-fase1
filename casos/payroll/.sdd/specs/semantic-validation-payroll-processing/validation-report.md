# Relatório de Validação Semântica — Payroll Processing

<!-- Resultados da execução. As alegações não excedem os cenários executados. -->

## Sumário

**Estado: EXECUTADO** (2026-07-20) contra o **COBOL não modificado** (GnuCOBOL 3.2), via wrapper com login + navegação de menu.

- **Cenários projetados (V-1..V-7): 7/7 consistentes** com o comportamento esperado.
- **Fuzz property-based sobre o `openapi.yaml`: 0 violações de contrato** (adaptador fiel); **DIV-1** (net negativo) confirmado empiricamente.

Vocabulário de nível de teste: **consistência comportamental para os cenários validados**, não verificação/preservação de semântica.

## Resultados por Cenário

| ID | Esperado | Observado | Resultado |
| --- | --- | --- | --- |
| V-1 | gross 53000,00 / tax 5300,00 / net 44700,00 | idem | consistente |
| V-2 | overtime 500 → gross 50500 / tax 5050 / net 45450 | idem | consistente |
| V-3 | 404 `EmployeeNotFound` | idem | consistente |
| V-4 | 400 `ValidationError` (dias>31) | idem | consistente |
| V-5 | 400 `ValidationError` (mês inválido) | idem | consistente |
| V-6 | 400 `ValidationError` (valor negativo) | idem | consistente |
| V-7 | net negativo **não** representado corretamente | net observado = valor absoluto (ex.: math −5000 → 5000) | anomalia confirmada (ver DIV-1) |

As regras `R-1..R-4` foram observadas executando **no COBOL real**.

## Registro de Divergências

| ID | Cenário(s) | Esperado vs observado | Origem | Disposição |
| --- | --- | --- | --- | --- |
| DIV-1 | V-7, fuzz (3/3 net-negativo) | net matemático negativo → legado exibe o **valor absoluto** (positivo) | ausência de guarda (`payroll.cbl:481-482`) + `WS-CALC-NET` sem sinal (`:67`) | **reportar** (`legacy-code-policy.md`); reimplementação exporia o sinal correto |

Nota semântica (não-divergência): o legado **trunca** o imposto (`COMPUTE` sem `ROUNDED`); uma reimplementação que arredondasse divergiria em até 0,01. A convenção correta (truncamento) foi modelada nos oráculos.

## Avaliação de Conformidade (escopada)

Para V-1..V-6: o comportamento do adaptador sobre o COBOL real foi **consistente** com o esperado (cálculo `R-1..R-4`, funcionário inexistente, validação `D-1`). Nenhuma alegação de verificação/preservação de semântica.

Para além do escopo projetado: o fuzzing expôs **DIV-1** (net negativo como valor absoluto) — anomalia grave do legado, reportada, não corrigida.

## Escopo e Limitações

- **Oráculo**: execução do **COBOL real** via wrapper (oráculo mais forte).
- **RESTler**: não executado (requer .NET); substituído por harness property-based sobre o mesmo `openapi.yaml`.
- **Ambiente**: GnuCOBOL 3.2 em macOS; funcionário de referência semeado (id 10001, base 50000,00).
- **Não validado**: capacidades de employee-management/reports (fora do run).

## Nota de Proveniência

- Ferramenta: Claude via workflow SDD + operacionalização Node 24 / GnuCOBOL 3.2. Execução 2026-07-20.
- Intervenção humana: aprovação por fase em todos os estágios.
- Legado: **não modificado**; defeitos reportados.
- Custo (tokens por estágio): não instrumentado (limitação RQ7).

## Contraste com o account-balance (para a qualificação)

- account-balance: regra **R-1 presente** (guarda contra saldo negativo) → débito acima do saldo é **rejeitado** corretamente.
- payroll: guarda **ausente** + campo sem sinal → net negativo é silenciosamente exibido como **positivo** (resultado incorreto).
- O mesmo pipeline expôs, nos dois casos, o comportamento real do legado e permitiu comparar a **presença vs. ausência** de uma regra de proteção — um eixo analítico forte.

## Estado da Execução após este Relatório

**Cadeia de artefatos completa (estágios 1–8) e operacionalizada**: wrapper funcional sobre o COBOL não modificado (login+menu), suíte transferível 7/7 consistente, DIV-1 confirmado. Próximos passos: RESTler quando houver .NET; instrumentar custo em tokens.

## Gate

- [x] Resultados registrados por cenário (executados)
- [x] Registro de divergências (DIV-1) com origem e disposição
- [x] Conformidade escopada; sem overclaim; nível-teste
- [x] Divergência de legado roteada à política de defeitos
- [x] Limitações e proveniência explícitas
- [x] Revisão humana: **Aprovar** (aprovado em 2026-07-20)

## Revisão de 2026-07-27 — escopo probatório e orçamento

Registrado após revisão crítica da dissertação. Não altera resultados; delimita o que eles sustentam.

- **Orçamento da campanha de fuzzing**: 60 operações. As contagens brutas de achados **não são comparáveis entre casos** com orçamentos diferentes; usar taxa normalizada. Ver `casos/analise/PROVENIENCIA.md`.
- **Escopo de "0 violações de contrato"**: harness, contrato e adaptador têm a mesma proveniência (o mesmo pipeline). O resultado é **autoconsistência de schema**, não atestação independente de fidelidade. Atestação independente requer instrumento externo (RESTler).
- **Transferibilidade da suíte**: exercitada empiricamente em `casos/analise/transferibilidade/`. Dois achados: (i) cenários que **caracterizam** comportamento legado não transferem como critério de aceitação — contra uma reimplementação corrigida eles falham por construção, e devem ser marcados como detectores de mudança; (ii) a suíte depende de reinício de estado entre cenários, capacidade que **o contrato não especifica**.
