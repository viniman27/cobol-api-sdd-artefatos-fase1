# Run Payroll — 2º Caso Empírico (Qualificação)

Segundo caso da pesquisa: reexecução do pipeline SDD de 8 estágios sobre o **Payroll Management System** (COBOL), mais rico que o account-balance (autenticação + 3 módulos, ~727 linhas). Autocontido; o run account-balance na raiz do projeto permanece intacto.

## Fonte legada (congelada em `legacy-cobol/`)

- `payroll.cbl` (638 linhas), `enhanced_modules.cbl` (89 linhas) — COBOL, formato fixo, **sem CICS** (arquivos flat).
- Dados: `employee.dat`, `payroll.dat`, `reports.txt`.
- Origem: github.com/JAGADISHSUNILPEDNEKAR/Payroll_Management_System.
- Compila com `cobc -x payroll.cbl`; interativo (login `admin`/`payroll123` → menu). Legado **read-only**.

## Capacidades observadas

- Autenticação (credenciais hardcoded)
- Employee Management (add, search por ID/nome, update/delete = stubs, list)
- **Payroll Processing** (cálculo de folha) — candidata à capacidade do run
- Reports (relatório mensal, holerite; top-5 e dept-summary = stubs)

## Decisões deste run

- **Idioma**: PT-BR. **Cadência**: por fase interna (máxima fidelidade). **Framework**: v2 em `payroll/.sdd/`.
- Papel na tese: **2º PoC completo e operacionalizável** (contraste com account-balance; enriquece a base empírica da qualificação).

## Progresso

| Estágio | Fase atual |
|---------|------------|
| 1 Pipeline Scope | **gate aprovado (2026-07-20)** |
| 2 Capability Selection | **gate aprovado (2026-07-20)** — payroll-processing |
| 3 Legacy Evidence | **gate aprovado (2026-07-20)** — E-1..E-22 |
| 4 Capability Semantics | **gate aprovado (2026-07-20)** — R-1..R-4 |
| 5 Canonical Data Boundary | **gate aprovado (2026-07-20)** — D-1/D-2 |
| 6 API Contract (OpenAPI) | **gate aprovado (2026-07-20)** — POST /payroll/calculations |
| 7 Adapter Behavior | **gate aprovado (2026-07-20)** — wrapper D-5 |
| 8 Semantic Validation | **gate aprovado (2026-07-20)** — 7/7 + DIV-1 |

**Run completo (8/8) e operacionalizado.** Wrapper Node→COBOL (login+menu) em `operationalization/` sobre o legado não modificado. Suíte transferível 7/7 consistente; fuzz 0 violações de contrato, **DIV-1** (net negativo exposto como valor absoluto) confirmado — `operationalization/FINDINGS.md`.
