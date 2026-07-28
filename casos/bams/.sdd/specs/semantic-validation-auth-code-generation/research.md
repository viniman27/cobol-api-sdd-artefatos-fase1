# Pesquisa e Decisões de Design — semantic-validation-auth-code-generation

## Sumário

- **Estágio**: 8 — Validação (run BAMS)
- **Escopo**: *integration-focused*; oráculos, propriedades, expansão exploratória.
- **Achados-chave**:
  - oráculo primário: COBOL real via harness
  - a validação é **por propriedade** (formato, cobertura, unicidade), não por valor
  - espera-se confirmar a colisão de seed (A-1)

## Registro de Pesquisa

### Tópico 1: Oráculos
- execução do COBOL real (harness) — mais forte; evidência `E-n`; contrato.

### Tópico 2: Propriedades
- V-1 formato (`^[0-9A-F]{6}$`); V-2 cobertura do range (P2/A-2); V-3 unicidade/colisão (A-1).

### Tópico 3: Exploratório
- fuzz property-based (massa de gerações; gerações em rápida sucessão para provocar colisão); RESTler quando houver .NET.

## Decisões de Design
### Plano + Relatório separados; oráculo = COBOL real; propriedades como cenários

## Riscos e Mitigações
- Overclaim de uniformidade — Mitigação: D-1 (não garantida); observar, não asseverar.

## Referências
- `validation-principles.md`, `legacy-code-policy.md`, `reference-restler`
