# Pesquisa e Decisões de Design — api-contract-payroll-processing

## Sumário

- **Estágio**: 6 — Contrato de API (run Payroll)
- **Escopo**: *integration-focused*; decisões de transporte (`D-n`). Formato OpenAPI.
- **Achados-chave**:
  - `POST /payroll/calculations` cria um cálculo (recurso de cálculo por funcionário/período)
  - `employee_not_found` e `validation_error` são erros genuínos (diferente da rejeição-de-negócio do account-balance)

## Registro de Pesquisa

### Tópico 1: Rota e método (D-3)

- **Decisão (D-3)**: `POST /payroll/calculations` com corpo `PayrollInput`; 200 com `PayrollResult`.
- **Racional**: o cálculo cria um registro (efeito de persistência); verbo POST; recurso "calculations".

### Tópico 2: Códigos de status (D-4)

- **Decisão (D-4)**:
  - sucesso → 200 `PayrollResult`
  - funcionário inexistente → 404 `EmployeeNotFound`
  - entrada inválida (`D-1`) → 400 `ValidationError`
- **Racional**: diferente do account-balance (onde a rejeição de débito era resultado de negócio = 200); aqui, funcionário inexistente e entrada inválida são erros de cliente. O **net anômalo**, por outro lado, **não** é erro: retorna 200 com o valor observado (`D-2`).

### Tópico 3: Representação do net (D-2 herdada)

- o `net` no corpo de sucesso é o observado do legado; a API não sinaliza a anomalia (é achado do estágio 8).

## Decisões de Design

### D-3 — `POST /payroll/calculations`
### D-4 — 200 sucesso / 404 funcionário inexistente / 400 validação

## Riscos e Mitigações

- Tratar net anômalo como erro — Mitigação: `D-2` (200 com observado).
- Confundir funcionário-inexistente com validação — Mitigação: 404 vs 400 distintos.

## Referências

- `steering/tech.md` (OpenAPI), `ears-format.md`, `traceability.md`
