# Pesquisa e Decisões de Design — capability-semantics-auth-code-generation

## Sumário

- **Estágio**: 4 — Semântica (run BAMS)
- **Escopo**: *integration-focused* sobre `E-n`; decisões interpretativas.
- **Achados-chave**:
  - a corretude é **por propriedade** (formato, hex, cobertura), não por valor
  - a geração é não-determinística (seed do relógio) → sem unicidade garantida
  - P2 (cobertura do range) é esperada mas **sem garantia formal**

## Registro de Pesquisa

### Tópico 1: Nomeação de regras/propriedades

- `R-1` formato: 6 caracteres (E-1, E-6).
- `R-2` alfabeto: cada char ∈ `0-9A-F` (E-3, E-8, P1/E-9).
- `R-3` geração semeada pelo relógio → não-determinística (E-4, E-5, E-12).
- **P2** (propriedade esperada): cobertura do range (E-10) — sem garantia formal (viés possível, E-13).

### Tópico 2: Disposição de A-1 (colisão de seed)

- **Decisão**: a semântica **não** garante unicidade entre chamadas; a "unicidade prática" do legado depende da granularidade do relógio (chamadas no mesmo centésimo colidem). Documenta-se a **ausência de garantia de unicidade** como propriedade.
- **Gatilho**: evidência de mecanismo anti-colisão no legado.

### Tópico 3: Disposição de A-2 (viés de range)

- **Decisão**: P2 é **esperada** mas não formalmente garantida; a distribuição exata é **inferência a confirmar empiricamente** no estágio 8 (property-based).
- **Gatilho**: evidência de garantia de distribuição.

## Decisões de Design

### R-1 formato / R-2 alfabeto hex / R-3 não-determinismo; P2 propriedade esperada sem garantia
### A-1 = ausência de garantia de unicidade; A-2 = distribuição a observar

## Riscos e Mitigações

- Afirmar unicidade/distribuição — Mitigação: documentar ausência de garantia; observar no estágio 8.

## Referências

- `ambiguity-management.md`, `validation-principles.md`, `traceability.md`
