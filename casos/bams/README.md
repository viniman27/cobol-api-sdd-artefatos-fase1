# Run BAMS — 3º Caso Empírico (Qualificação)

Terceiro caso: pipeline SDD de 8 estágios + operacionalização sobre o **BAMS — BarnCamp Attendee Management System** (COBOL/GnuCOBOL), um "intentional legacy system" de gestão de participantes de evento. Domínio novo (banco → RH → **gestão de evento/segurança**) e estrutura mais rica (**usa copybooks**).

## Fonte legada (congelada em `legacy-cobol/`)

- 6 programas `.cbl` + 9 copybooks `.cpy` (~1105 linhas). Origem: github.com/mikebharris/BAMS.
- Compila em GnuCOBOL (`cobc -x -free -std=default`), testado em macOS pelo autor. **Sem CICS**.
- O `bams.cbl` principal usa **SCREEN SECTION** (UI curses) — difícil de dirigir por stdin.
- `createAuthCode.cbl`: subprograma autocontido (`PROCEDURE DIVISION USING NewAuthCode`) que gera um código de autenticação de 6 dígitos hex; tem `createAuthCodeTest.cbl`.

## Capacidade selecionada (Stage 2)

**auth-code-generation** (`createAuthCode`): autocontida, testável, com regra clara (6 chars; cada char hex 0-9A-F; seed do relógio) e um **quirk conhecido** (colisão de seed no mesmo centésimo de segundo → códigos idênticos). Evita a UI curses e é ideal para **property-based testing/fuzzing**.

## Decisões deste run

- **Idioma**: PT-BR. **Cadência**: por fase interna. **Framework**: v2 em `casos/bams/.sdd/`.
- Papel: 3º caso — domínio de segurança + capacidade inerentemente property-based; harness que **CALL** o subprograma legado não modificado.

## Progresso

| Estágio | Fase |
|---------|------|
| 1 Pipeline Scope | **gate aprovado (2026-07-21)** |
| 2 Capability Selection | **gate aprovado (2026-07-21)** — auth-code-generation |
| 3 Legacy Evidence | **gate aprovado (2026-07-21)** — E-1..E-14 |
| 4 Capability Semantics | **gate aprovado (2026-07-21)** — R-1..R-3 + P2 |
| 5 Canonical Data Boundary | **gate aprovado (2026-07-21)** — AuthCode + D-1/D-2 |
| 6 API Contract (OpenAPI) | **gate aprovado (2026-07-21)** — POST /auth-codes |
| 7 Adapter Behavior | **gate aprovado (2026-07-21)** — wrapper D-4 (harness) |
| 8 Semantic Validation | **gate aprovado (2026-07-21)** — V-1 formato 120/120, V-2 cobertura 16/16, V-3 colisão A-1 confirmada (DIV-1); 0 violações de contrato |

## Operacionalização (`operationalization/`)

Harness Node→COBOL sobre o `createAuthCode` legado **não modificado** (harness `CALL` como o `createAuthCodeTest.cbl` do repo), expondo `POST /auth-codes` conforme `openapi.yaml`. Validação **property-based**:

- **V-1 formato** (`^[0-9A-F]{6}$`): 120/120 (fuzz) + 40/40 (suíte) — consistente.
- **V-2 cobertura**: 16/16 dígitos hex observados; A-2 (viés de range) **não** se manifestou.
- **V-3 (não-)unicidade**: colisão de semente **confirmada** (DIV-1/A-1) — 28/30 colisões em rajada, sequência de 16 códigos idênticos. Não é violação de contrato (D-1).
- Suíte transferível 4/4 (`TARGET_BASE_URL` para reuso); fuzz com **0** violações de contrato. RESTler não executável (sem .NET) — substituído por fuzz property-based.
