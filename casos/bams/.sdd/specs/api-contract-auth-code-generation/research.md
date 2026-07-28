# Pesquisa e Decisões de Design — api-contract-auth-code-generation

## Sumário

- **Estágio**: 6 — Contrato de API (run BAMS)
- **Escopo**: *integration-focused*; decisão de transporte (`D-3`). OpenAPI.
- **Achados-chave**:
  - `POST /auth-codes` cria um código (recurso auth-code)
  - o contrato expressa formato/alfabeto (pattern), não unicidade/uniformidade (D-1)

## Registro de Pesquisa

### Tópico 1: Rota e método (D-3)

- **Decisão (D-3)**: `POST /auth-codes` → 201 com `{ authCode }`.
- **Racional**: a geração cria um novo código (efeito de criação); sem entrada.

### Tópico 2: Propriedades no esquema

- `pattern: ^[0-9A-F]{6}$` expressa `R-1`/`R-2`; a descrição registra que unicidade/uniformidade não são garantidas (D-1).

## Decisões de Design

### D-3 — `POST /auth-codes` → 201 `{ authCode }`

## Riscos e Mitigações

- Prometer unicidade no contrato — Mitigação: descrição explícita (D-1); verificação empírica no estágio 8.

## Referências

- `steering/tech.md` (OpenAPI), `ears-format.md`, `traceability.md`
