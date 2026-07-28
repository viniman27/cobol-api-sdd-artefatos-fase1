# Especificação de Fronteira Canônica de Dados — Auth Code Generation

## Propósito

Estabelece os significados de dados neutros da capacidade **auth-code-generation**, derivados da semântica (estágio 4). Base para o contrato (estágio 6). Cada elemento deriva de `R-n`/semântica ou `D-n`.

## Disciplina de Integridade da Fronteira

- Elementos derivam de `R-n`/`D-n`; sem endpoints/métodos/status; nível de teste.

## Seção 1: Autoridade Upstream e Condição de Entrada

- **Semântica — auth-code-generation** (gate 2026-07-21).
- Restrições: C1 (UI curses), C2 (persistência), C3 (subprogramas), C4 (read-only).

## Seção 2: Decisões de Projeto

### D-1 — Propriedades Validáveis vs. Não Garantidas

- **Decisão**: o tipo `AuthCode` carrega `R-1` (6 caracteres) e `R-2` (alfabeto `[0-9A-F]`) como restrições **validáveis** por um consumidor. **P2** (cobertura do range) e a **unicidade** (A-1) são propriedades **estatísticas/não garantidas** — expostas como observadas, **não** asseguradas pela fronteira.
- **Racional**: fidelidade à semântica; não prometer o que o legado não garante (`legacy-code-policy.md`).

### D-2 — Não-determinismo Exposto

- **Decisão**: a fronteira **não** introduz determinismo nem unicidade; a geração é exposta como é.
- **Consequência**: A-1 (colisão de seed) e A-2 (viés de range) são achados observáveis no estágio 8 (property-based).

## Seção 3: Tipo Canônico

- **`AuthCode`**: string de comprimento **exatamente 6**, cada caractere ∈ `[0-9A-F]` (padrão `^[0-9A-F]{6}$`). Derivado de `R-1` (formato) e `R-2` (alfabeto).

## Seção 4: Fronteira Canônica da Operação

**`gerarAuthCode() → AuthCode`**

| Elemento | Tipo | Significado | Mapeamento legado |
| --- | --- | --- | --- |
| entrada | — | nenhuma | — |
| saída | `AuthCode` | código de autenticação gerado | `CALL 'createAuthCode' USING NewAuthCode` (`createAuthCode.cbl:17-25`) |

Pré-condição/efeito: sem estado persistente; não-determinística (R-3).

## Seção 5: Nota de Propriedades para o Estágio 6

O contrato (estágio 6) **pode** expressar `R-1`/`R-2` no esquema (ex.: `pattern: ^[0-9A-F]{6}$`), mas **não** deve prometer:

- **unicidade** entre chamadas (A-1: colisão de seed possível);
- **distribuição uniforme** dos dígitos (A-2: viés de range possível).

Essas propriedades são verificadas **empiricamente** (property-based) no estágio 8, não asseveradas pelo contrato.

## Seção 6: Gate de Completude e Condição de Entrada do Estágio 6

- [x] `D-1` e `D-2` registradas com racional (Seção 2) — R2
- [x] `AuthCode` definido (`^[0-9A-F]{6}$`) (Seção 3) — R3
- [x] Operação `gerarAuthCode` com mapeamento legado (Seção 4) — R4
- [x] Nota de propriedades para o estágio 6 (Seção 5) — R5
- [x] Autoridade e disciplina (Seção 1) — R1
- [x] Sem vocabulário de transporte — R1
- [x] Revisão humana: **Aprovar** (aprovado em 2026-07-21)

**Condição de entrada do estágio 6**: gate aprovado. **Satisfeita.**
