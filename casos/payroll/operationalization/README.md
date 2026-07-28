# Operacionalização Payroll — Wrapper Node→COBOL + Suíte Transferível

Operacionalização dos estágios 7–8 do run Payroll: adaptador que dirige o **payroll COBOL legado não modificado** (com login e navegação de menu) expondo o contrato `openapi.yaml`, e a suíte de testes transferível.

## Arquitetura (5 camadas, D-5)

```
HTTP → validação (D-1) → adaptador/mapeador → binding Node→COBOL (login+menu) → COBOL não modificado
 server.js    validation.js        mapper (server)         cobolBinding.js            build/payrollsys
```

O binding, por cálculo, sobe um processo do payroll, faz **login (`admin`/`payroll123`)**, navega o menu (**principal → 2 Payroll Processing**), envia as entradas e lê gross/tax/net (ou detecta "Employee not found!"). Estado em **arquivos flat**: cada execução usa um diretório isolado com `employee.dat` semeado (funcionário 10001, base 50000.00) — preparação de ambiente, não modificação de código. Regras `R-1..R-4` executam no COBOL.

## Pré-requisitos

- Node.js ≥ 20; GnuCOBOL (`cobc`).

## Uso

```bash
npm run build   # compila payroll.cbl (formato fixo) -> build/payrollsys
npm start       # adaptador em http://localhost:3100
npm test        # suíte transferível (V-1..V-7)
npm run fuzz    # exploratório property-based sobre o openapi.yaml
```

Transferível: `TARGET_BASE_URL=<url> npm test` roda a mesma suíte contra outra implementação atrás do mesmo contrato.

## Resultados (2026-07-20)

- Suíte projetada: **7/7 consistentes** contra o COBOL real (incl. cálculo, funcionário inexistente 404, validação 400).
- Fuzz: **0 violações de contrato**; **DIV-1 net negativo exposto como valor absoluto** confirmado (3/3 casos) — ver `FINDINGS.md`.

## RESTler

`openapi.yaml` pronto para o RESTler (não executado — requer .NET). O harness property-based é o substituto.

## Relação com as especificações

Código **auxiliar** (não-autoritativo). Autoridade: cadeia `payroll/.sdd/specs/`. Resultados alimentam o `validation-report.md` do estágio 8.
