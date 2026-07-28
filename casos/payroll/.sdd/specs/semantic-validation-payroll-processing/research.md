# Pesquisa e Decisões de Design — semantic-validation-payroll-processing

## Sumário

- **Estágio**: 8 — Validação Semântica (run Payroll)
- **Escopo**: *integration-focused*; oráculos, cenários, expansão exploratória.
- **Achados-chave**:
  - o oráculo primário é a **execução do COBOL real** via wrapper (disponível)
  - cenários cobrem cálculo (overtime/imposto/net), funcionário inexistente e validação
  - o net negativo (A-1) é alvo de cenário exploratório para confirmação empírica

## Registro de Pesquisa

### Tópico 1: Oráculos

- execução do COBOL real (mais forte, disponível); evidência ancorada `E-n`; contrato revisado.

### Tópico 2: Cenários

- Grupos: A) cálculo válido (valores conhecidos → gross/tax/net esperados por `R-1..R-4`); B) funcionário inexistente → 404; C) validação `D-1` → 400; D) **exploratório**: net negativo (deduções altas).

### Tópico 3: Expansão exploratória

- fuzz property-based sobre `openapi.yaml`; RESTler quando houver .NET; achados de legado → `legacy-code-policy.md`. Expectativa: confirmar a anomalia de net negativo/campo sem sinal.

## Decisões de Design

### Plano + Relatório separados; oráculo = COBOL real; net negativo como sonda exploratória

## Riscos e Mitigações

- Overclaim — Mitigação: vocabulário nível-teste, escopo explícito.
- Divergência de legado como bug do adaptador — Mitigação: registro `DIV-n` com origem.

## Referências

- `validation-principles.md`, `legacy-code-policy.md`, `reference-restler`
