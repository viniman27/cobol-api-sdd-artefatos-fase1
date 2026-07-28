# Pesquisa e Decisões de Design — pipeline-scope-payroll

## Sumário

- **Estágio**: 1 — Escopo do Pipeline (run Payroll)
- **Escopo de descoberta**: document-first / *light*; inventário do sistema Payroll sobre o fonte congelado; sem pesquisa externa.
- **Achados-chave**:
  - programa único (`payroll.cbl`, 638 linhas) + `enhanced_modules.cbl` (89), sem CICS, arquivos flat
  - quatro capacidades candidatas; várias operações são stubs ("under development")
  - a capacidade de **cálculo de folha** tem regra de negócio real e um candidato a achado (ausência de guarda para net negativo)

## Registro de Pesquisa

### Tópico 1: Inventário da fonte

- **Fontes**: `payroll/legacy-cobol/payroll.cbl`, `enhanced_modules.cbl`, `employee.dat`, `payroll.dat`, `reports.txt`.
- **Achados**: `IDENTIFICATION`/`ENVIRONMENT`/`DATA`/`PROCEDURE` num único programa; `FILE-CONTROL` com 3 arquivos LINE SEQUENTIAL; PROCEDURE organizada em parágrafos com `PERFORM`/`EVALUATE`; sem copybooks/CICS.
- **Implicações**: inventário para a Seção 1; formato fixo (compila com `cobc -x`).

### Tópico 2: Panorama de capacidades

- **Achados (âncoras)**: autenticação (`payroll.cbl:108-123`), employee management (`:155-409`; update/delete são stubs `:369-387`), payroll processing (`:411-500`), reports (`:502-638`; top-5/dept-summary stubs `:624-638`).
- **Implicações**: múltiplas capacidades candidatas; o estágio 2 seleciona uma. Stubs ficam fora de escopo.

### Tópico 3: Dependências e candidatos a achado

- **Achados**: `CALCULATE-PAYROLL` (`:472-482`) — overtime = horas×100,00; gross = base+overtime+bônus; tax = gross×10%; net = gross−tax−deductions. **Não há guarda impedindo net negativo** (contraste com a regra R-1 do account-balance).
- **Implicações**: candidato a regra/achado semântico para o estágio 4; sustenta a escolha de "cálculo de folha" como capacidade rica.

## Avaliação de Padrão de Arquitetura (do documento)

| Opção | Descrição | Forças | Riscos/Limitações | Nota |
| --- | --- | --- | --- | --- |
| Documento de escopo em 5 seções + gate | Alinhado à anatomia canônica | Rastreabilidade; panorama de capacidades explícito | — | Escolhida |
| Nota curta | Só o essencial | Rápida | Perde panorama e restrições | Rejeitada |

## Decisões de Design

### Decisão: Panorama de capacidades no escopo (sistema multi-capacidade)

- **Contexto**: diferente do account-balance (1 capacidade), o Payroll tem várias.
- **Escolha**: inventariar as capacidades candidatas no escopo e delegar a seleção ao estágio 2.
- **Justificativa**: exercita a seleção de forma **não-trivial** (mais próxima do caso institucional; RQ8).

### Decisão: Stubs explicitamente fora de escopo

- **Contexto**: update/delete/top-5/dept-summary são "under development".
- **Escolha**: declarar fora de escopo no estágio 1.
- **Justificativa**: evita evidência/semântica sobre comportamento inexistente.

## Riscos e Mitigações

- Tratar o PoC como institucional — Mitigação: notas de aplicabilidade (RQ8).
- Selecionar capacidade sobre um stub — Mitigação: stubs fora de escopo já no estágio 1.
- Antecipar semântica no escopo — Mitigação: disciplina de integridade (achados são candidatos, não afirmações).

## Achado de Reprodutibilidade

Contagem congelada: `payroll.cbl` 638 + `enhanced_modules.cbl` 89 = **727 linhas** COBOL. Sem camada de referência Node.js (diferente do account-balance).

## Referências

- `steering/pipeline.md`, `steering/research-questions.md`
- `settings/rules/legacy-code-policy.md`, `settings/rules/design-principles.md`
