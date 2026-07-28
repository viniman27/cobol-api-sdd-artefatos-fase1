# Pesquisa e Decisões de Design — canonical-data-boundary-auth-code-generation

## Sumário

- **Estágio**: 5 — Fronteira Canônica (run BAMS)
- **Escopo**: *integration-focused*; decisões `D-n` e o tipo `AuthCode`.
- **Achados-chave**:
  - formato/alfabeto são validáveis (pattern); cobertura/unicidade não são garantidas
  - a operação de geração não tem entrada; saída = `AuthCode`

## Registro de Pesquisa

### Tópico 1: D-1 — Propriedades validáveis vs. não garantidas

- **Decisão**: o tipo `AuthCode` carrega `R-1` (6 chars) e `R-2` (`[0-9A-F]`) como restrições **validáveis**; P2 (cobertura) e unicidade (A-1) são **estatísticas/não garantidas** — expostas, não asseguradas.
- **Racional**: fidelidade à semântica; o contrato não deve prometer o que o legado não garante.

### Tópico 2: D-2 — Exposição do não-determinismo

- **Decisão**: a fronteira não introduz determinismo/unicidade; a geração é exposta como é.
- **Consequência**: A-1/A-2 viram achados observáveis no estágio 8 (property-based).

### Tópico 3: Tipo e operação

- `AuthCode`: `^[0-9A-F]{6}$`. Operação `gerarAuthCode`: sem entrada → `AuthCode`.

## Decisões de Design

### D-1 — Propriedades validáveis (formato/alfabeto) vs. não garantidas (cobertura/unicidade)
### D-2 — Não-determinismo exposto como observado

## Riscos e Mitigações

- Prometer unicidade/uniformidade no contrato — Mitigação: `D-1` restringe o que é asseverado.

## Referências

- `traceability.md`, `validation-principles.md`, `legacy-code-policy.md`
