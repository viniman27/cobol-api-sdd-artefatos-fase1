# Braço-baseline — payroll

- **Data**: 2026-07-27
- **Modelo**: claude-opus-5 (executor isolado, sessão sem contexto do projeto)
- **Insumo**: `payroll.cbl` (cópia congelada, workspace neutro)
- **Prompt**: `../prompt.md`, verbatim, mais a nota de escopo ("focar na capacidade de
  cálculo de folha"), necessária porque o programa contém várias capacidades e o
  braço-pipeline também selecionou apenas uma (Stage 2).
- **Isolamento**: executor instruído a ler apenas o arquivo COBOL e a desconsiderar
  qualquer instrução metodológica do projeto.

---

## Contrato produzido (trechos determinantes)

Rotas: `POST /payroll-runs`, `GET /payroll-runs`,
`GET /employees/{employeeId}/salary-slips/{year}/{month}`.

```yaml
info:
  description: |
    ### Regra de cálculo (fiel ao legado)
    overtimePay = overtimeHours * 100.00          (taxa fixa no programa)
    grossSalary = employeeBaseSalary + overtimePay + bonus
    tax         = grossSalary * 0.10              (alíquota fixa no programa)
    netSalary   = grossSalary - tax - deductions

    O salário-base não é enviado pelo cliente: é lido do cadastro do empregado
    (arquivo employee.dat, campo EMP-BASE-SALARY). O empregado precisa existir.

    ### Observações de fidelidade
    - daysWorked é capturado e persistido, mas não participa de nenhum cálculo.
    - Os COMPUTE do legado não usam ROUNDED: os valores monetários são
      truncados em 2 casas decimais, não arredondados.
    - Os campos de resultado são PIC 9(n)V99 (sem sinal). Quando
      tax + deductions > grossSalary, o líquido é negativo e o legado armazena
      o valor absoluto. Esse comportamento é sinalizado em warnings.
    - A gravação é append-only: não há chave única por (empregado, mês, ano);
      execuções repetidas geram múltiplos registros.

components:
  schemas:
    AppliedRates:
      description: |
        Parâmetros constantes embutidos no programa COBOL
        (WS-OVERTIME-RATE, WS-TAX-RATE). Expostos na resposta para tornar o
        cálculo auditável pelo consumidor.
      properties:
        overtimeHourlyRate: { description: "Constante = 100.00", example: 100.00 }
        taxRate:            { description: "Constante = 0.10",   example: 0.10 }

    CalculationWarning:
      enum:
        - NET_SALARY_NEGATIVE_STORED_AS_ABSOLUTE
        - TAX_TRUNCATED
        - NET_TRUNCATED
        - DAYS_WORKED_NOT_USED_IN_CALCULATION

    PayrollRun:
      properties:
        tax:
          description: 'grossSalary * 0.10, truncado em 2 casas decimais.'
        netSalary:
          description: |
            grossSalary - tax - deductions, em valor absoluto — reflete
            exatamente o que é gravado em PAY-NET-SALARY (campo sem sinal).
            Consulte netSalaryIsNegative para o sinal real.
        netSalaryIsNegative:
          type: boolean
          description: |
            true quando tax + deductions > grossSalary. Torna explícita a perda
            de sinal do campo COBOL sem alterar o valor persistido.

    Money7: { maximum: 9999999.99, multipleOf: 0.01 }   # PIC 9(7)V99
    Money6: { maximum: 999999.99,  multipleOf: 0.01 }   # PIC 9(6)V99
    Money9: { maximum: 999999999.99, multipleOf: 0.01 } # PIC 9(9)V99
```

## Nota de decisões (reproduzida verbatim)

**1. Recorte da capacidade.** O programa é um monólito de menu com três módulos (cadastro de empregados, processamento de folha, relatórios). Extraí apenas a capacidade de cálculo de folha: `PAYROLL-PROCESSING` → `CHECK-EMPLOYEE-EXISTS` → `CALCULATE-PAYROLL` → `SAVE-PAYROLL-RECORD`, mais as duas leituras que consomem diretamente o resultado desse cálculo (`MONTHLY-PAYROLL-REPORT` e `EMPLOYEE-SALARY-SLIP`). CRUD de empregado, buscas por nome e os parágrafos marcados como "Feature under development" (`UPDATE-EMPLOYEE`, `DELETE-EMPLOYEE`, `TOP-EMPLOYEES-REPORT`, `DEPARTMENT-SUMMARY`) ficaram fora — os últimos porque não têm comportamento algum a expor.

**2. De fluxo conversacional para recurso.** O legado é uma sequência de `ACCEPT` intercalados com `DISPLAY`. Colapsei todos os `ACCEPT` de `PAYROLL-PROCESSING` em um único payload de `POST /payroll-runs`, transformando a interação turno-a-turno em uma transação atômica. O nome do recurso ("payroll run") não vem do código; foi escolhido porque `payroll.dat` guarda uma execução de folha por registro.

**3. Salário-base não é entrada da API.** É a decisão mais relevante de contrato. `CHECK-EMPLOYEE-EXISTS` faz duas coisas ao mesmo tempo: valida a existência e carrega `EMP-BASE-SALARY` em `WS-TEMP-SALARY`. Manter isso do lado do servidor preserva a semântica (o cliente não pode injetar um salário-base arbitrário) e é o que justifica o `404 EMPLOYEE_NOT_FOUND` como resposta de primeira classe. Ainda assim, devolvo `baseSalary` e `overtimePay` na resposta: sem eles o consumidor não consegue reconstruir o bruto e a API vira uma caixa-preta.

**4. Constantes viraram dados de resposta, não parâmetros.** `WS-OVERTIME-RATE` (100.00) e `WS-TAX-RATE` (0.10) são literais de `WORKING-STORAGE`. Não os transformei em entrada — isso inventaria um comportamento inexistente. Mas os exponho em `appliedRates`, porque um consumidor moderno precisa saber com que parâmetros o número foi produzido, e porque isso deixa preparada uma futura versão em que as alíquotas sejam parametrizáveis.

**5. Domínios derivados das cláusulas PIC.** Todos os `minimum`/`maximum`/`multipleOf` saem diretamente das PICTURE: `9(5)` → 0–99999, `9(3)V99` → 0–999.99, `9(6)V99` → 0–999999.99, `9(7)V99` → 0–9999999.99, totalizadores `9(9)V99`. Isso mantém a API e o núcleo legado com o mesmo domínio de aceitação, evitando que a API aceite valores que o COBOL truncaria silenciosamente. Duas exceções deliberadas: restringi `month` a 1–12 e coloquei piso 1900 em `year`, porque o legado aceita 0–99 e 0–9999 sem validação e esses valores não têm uso operacional (documentei o desvio no schema).

**6. Onde escolhi fidelidade em vez de "corrigir".**
- `daysWorked` é aceito e devolvido, mas não entra em conta alguma. Não o removi (perderia informação persistida) nem passei a usá-lo (mudaria o resultado). Documentei e criei o warning `DAYS_WORKED_NOT_USED_IN_CALCULATION`.
- O prompt do legado diz "max 31" para dias trabalhados, mas nada valida isso. Mantive 0–99 para não rejeitar entradas que o sistema atual aceita — apertar isso é uma decisão de negócio, não de tradução.
- Os `COMPUTE` não têm `ROUNDED`: há truncamento, não arredondamento. Declarei isso explicitamente, porque uma reimplementação que arredonde produz divergência de centavos em massa.
- Líquido negativo: `PAY-NET-SALARY` é `PIC 9(7)V99`, sem sinal, então o legado grava o módulo. Em vez de "consertar" devolvendo negativo, mantive `netSalary` como o valor persistido e adicionei o booleano `netSalaryIsNegative` mais um warning. O consumidor recebe a verdade sem que o contrato minta sobre o que está no arquivo.

**7. Ausência de idempotência foi documentada, não resolvida.** `SAVE-PAYROLL-RECORD` usa `OPEN EXTEND` e não há verificação de duplicata por (empregado, mês, ano) — ao contrário do que ocorre no cadastro, que tem `CHECK-DUPLICATE-ID`. Portanto `POST` é não-idempotente por design e isso está escrito no contrato. Não incluí `Idempotency-Key` porque introduziria um comportamento que o sistema atual não tem; é a primeira melhoria que eu proporia numa v2, junto com uma chave natural de competência.

**8. Consequências da duplicata na camada de leitura.** Como duplicatas são possíveis, separei duas operações: `GET /payroll-runs` (coleção, reproduz o relatório mensal com totais) e `GET /employees/{id}/salary-slips/{year}/{month}` (holerite único). O holerite retorna a primeira ocorrência, porque `EMPLOYEE-SALARY-SLIP` faz `MOVE 'Y' TO WS-EOF` ao encontrar o primeiro casamento e para de ler. Documentei também que `recordCount` conta registros e não empregados distintos, e que `totalNet` soma módulos — dois pontos onde o total do legado pode não bater com a intuição de quem consome.

**9. Autenticação foi reposicionada, não replicada.** `AUTHENTICATE-USER` compara com `admin`/`payroll123` hardcoded. Isso não pode atravessar a fronteira da API. Declarei `bearerAuth` (JWT) com a autenticação delegada a um provedor externo, preservando apenas o efeito observável — `401` para credencial inválida.

**10. Erros.** Mapeei os únicos dois caminhos de falha que o programa realmente distingue: empregado inexistente (`404`) e credencial inválida (`401`). Acrescentei `400` para violação de domínio e `422` para estouro de capacidade dos campos — situações que hoje ocorrem como truncamento silencioso no COBOL e que, numa API, precisam ser falhas explícitas em vez de resultados errados.

---

## Verificação factual das afirmações do baseline (feita pelo pesquisador)

Conferidas contra `payroll.cbl` congelado:

| Afirmação do baseline | Verificação | Veredicto |
| --- | --- | --- |
| `overtimePay = horas × 100.00` | `COMPUTE WS-CALC-OVERTIME-PAY = WS-INPUT-OT-HOURS * WS-OVERTIME-RATE`, `VALUE 100.00` | correta |
| `tax = gross × 0.10`, truncado | `COMPUTE WS-CALC-TAX = WS-CALC-GROSS * WS-TAX-RATE`, sem `ROUNDED` | correta |
| salário-base lido do cadastro | `MOVE EMP-BASE-SALARY TO WS-TEMP-SALARY` (linha 464) e uso em `WS-CALC-GROSS` (linha 477) | correta |
| `daysWorked` não participa do cálculo | usos em 29, 487, 557, 612 — apenas declaração, gravação e exibição; ausente de `CALCULATE-PAYROLL` | correta |
| `PAY-NET-SALARY` sem sinal grava o módulo | `PIC 9(7)V99` sem `S`; confirmado empiricamente no Stage 8 (DIV-1) | correta |
| gravação *append-only* sem chave | `OPEN EXTEND PAYROLL-FILE` em `SAVE-PAYROLL-RECORD`, sem verificação de duplicata | correta |

Nenhuma afirmação factual incorreta identificada.
