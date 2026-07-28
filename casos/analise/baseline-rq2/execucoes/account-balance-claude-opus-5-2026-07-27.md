# Braço-baseline — account-balance

- **Data**: 2026-07-27
- **Modelo**: claude-opus-5 (executor isolado, sessão sem contexto do projeto)
- **Insumo**: `main.cob`, `operations.cob`, `data.cob` (cópias congeladas, workspace neutro)
- **Prompt**: `../prompt.md`, verbatim
- **Isolamento**: executor instruído a ler apenas os três arquivos COBOL e a desconsiderar
  qualquer instrução metodológica do projeto. Não acessou `.sdd/`, `operationalization/`,
  `monografia/` nem memórias.

---

## Contrato produzido

```yaml
openapi: 3.0.3
info:
  title: Account Balance API
  version: 1.0.0
  description: |
    Contrato REST que expõe a capacidade de negócio implementada pelo sistema
    COBOL legado "Account Management System" (MainProgram / OperationsProgram /
    DataProgram).

    Capacidade exposta:
      - consultar o saldo corrente da conta (operação legada `TOTAL `);
      - creditar um valor no saldo (operação legada `CREDIT`);
      - debitar um valor do saldo, com recusa quando o saldo é insuficiente
        (operação legada `DEBIT `).

    Escopo e limites herdados do legado:
      - O legado opera sobre UMA única conta implícita, sem identificador,
        sem titular e sem moeda. Por isso a conta é modelada como recurso
        singleton (`/account`), e não como coleção.
      - O saldo é mantido em `STORAGE-BALANCE PIC 9(6)V99`, inicializado em
        1000.00. Valores e saldos são não-negativos, com no máximo 6 dígitos
        inteiros e exatamente 2 casas decimais (0.00 a 999999.99).
      - O menu interativo (DISPLAY/ACCEPT) e o laço de repetição do
        MainProgram são interface de usuário, não regra de negócio, e portanto
        não são expostos neste contrato.
servers:
  - url: https://api.example.com/v1
  - url: http://localhost:8080/v1

paths:
  /account/balance:
    get:
      summary: Consultar saldo
      description: |
        Retorna o saldo corrente da conta. Equivalente à operação legada
        `TOTAL ` (leitura via `CALL 'DataProgram' USING 'READ'`). Operação
        somente leitura: não altera o estado do sistema.
      operationId: getBalance
      responses:
        '200':
          description: Saldo corrente da conta.
          content:
            application/json:
              schema: { $ref: '#/components/schemas/AccountBalance' }
              examples:
                saldoInicial:
                  summary: Saldo inicial do legado
                  value: { balance: "1000.00" }
        '500': { $ref: '#/components/responses/InternalError' }
        '503': { $ref: '#/components/responses/LegacyUnavailable' }

  /account/credits:
    post:
      summary: Creditar valor na conta
      description: |
        Adiciona `amount` ao saldo corrente e persiste o novo saldo.
        Equivalente à operação legada `CREDIT` (`READ`, `ADD AMOUNT TO
        FINAL-BALANCE`, `WRITE`).

        O legado não valida estouro de capacidade do campo `PIC 9(6)V99`
        (o `ADD` não possui `ON SIZE ERROR`), o que provoca truncamento
        silencioso dos dígitos de ordem superior. Este contrato recusa
        explicitamente a operação com `422 BALANCE_OVERFLOW` quando o saldo
        resultante ultrapassaria 999999.99, em vez de propagar o truncamento.
      operationId: creditAccount
      parameters:
        - $ref: '#/components/parameters/IdempotencyKey'
      requestBody:
        required: true
        content:
          application/json:
            schema: { $ref: '#/components/schemas/AmountRequest' }
      responses:
        '200':
          description: Crédito aplicado. Retorna o saldo resultante.
          content:
            application/json:
              schema: { $ref: '#/components/schemas/TransactionResult' }
        '400': { $ref: '#/components/responses/BadRequest' }
        '422':
          description: |
            Requisição bem formada, mas não aplicável pela regra de negócio.
            Código possível: `BALANCE_OVERFLOW`.
          content:
            application/json:
              schema: { $ref: '#/components/schemas/Error' }
        '500': { $ref: '#/components/responses/InternalError' }
        '503': { $ref: '#/components/responses/LegacyUnavailable' }

  /account/debits:
    post:
      summary: Debitar valor da conta
      description: |
        Subtrai `amount` do saldo corrente e persiste o novo saldo, desde que
        o saldo corrente seja maior ou igual ao valor solicitado. Equivalente
        à operação legada `DEBIT ` (`READ`, teste `IF FINAL-BALANCE >= AMOUNT`,
        `SUBTRACT`, `WRITE`).

        Se o saldo for menor que o valor solicitado, nenhuma alteração de
        estado ocorre e a operação é recusada com `422 INSUFFICIENT_FUNDS`
        (equivalente à mensagem legada "Insufficient funds for this debit.").
        Débito de valor exatamente igual ao saldo é permitido e resulta em
        saldo 0.00, conforme a comparação `>=` do legado.
      operationId: debitAccount
      parameters:
        - $ref: '#/components/parameters/IdempotencyKey'
      requestBody:
        required: true
        content:
          application/json:
            schema: { $ref: '#/components/schemas/AmountRequest' }
      responses:
        '200':
          description: Débito aplicado. Retorna o saldo resultante.
          content:
            application/json:
              schema: { $ref: '#/components/schemas/TransactionResult' }
        '400': { $ref: '#/components/responses/BadRequest' }
        '422':
          description: |
            Requisição bem formada, mas não aplicável pela regra de negócio.
            Código possível: `INSUFFICIENT_FUNDS`.
          content:
            application/json:
              schema: { $ref: '#/components/schemas/Error' }
        '500': { $ref: '#/components/responses/InternalError' }
        '503': { $ref: '#/components/responses/LegacyUnavailable' }

components:
  parameters:
    IdempotencyKey:
      name: Idempotency-Key
      in: header
      required: false
      description: |
        Chave opcional de idempotência definida pelo cliente. Não existe no
        legado: é uma concessão de modernização, já que crédito e débito são
        operações não idempotentes e a repetição de uma requisição por
        retentativa de rede aplicaria o valor duas vezes.
      schema: { type: string, minLength: 1, maxLength: 128 }

  schemas:
    Money:
      type: string
      description: |
        Valor monetário decimal não negativo, representado como string para
        evitar perda de precisão em ponto flutuante. Espelha o campo COBOL
        `PIC 9(6)V99`: até 6 dígitos inteiros e exatamente 2 casas decimais.
        Faixa válida: 0.00 a 999999.99. O legado não registra moeda; a
        interpretação da unidade monetária é externa ao contrato.
      pattern: '^\d{1,6}\.\d{2}$'
      example: "1000.00"

    AccountBalance:
      type: object
      required: [balance]
      properties:
        balance: { allOf: [{ $ref: '#/components/schemas/Money' }] }
      additionalProperties: false

    AmountRequest:
      type: object
      required: [amount]
      properties:
        amount:
          allOf: [{ $ref: '#/components/schemas/Money' }]
          description: |
            Valor a ser creditado ou debitado. Não negativo, conforme o campo
            legado `AMOUNT PIC 9(6)V99` (sem sinal). O valor 0.00 é aceito e
            resulta em saldo inalterado, reproduzindo o comportamento do legado.
      additionalProperties: false

    TransactionResult:
      type: object
      required: [previousBalance, amount, balance]
      properties:
        previousBalance: { allOf: [{ $ref: '#/components/schemas/Money' }] }
        amount:          { allOf: [{ $ref: '#/components/schemas/Money' }] }
        balance:         { allOf: [{ $ref: '#/components/schemas/Money' }] }
      additionalProperties: false

    Error:
      type: object
      required: [code, message]
      properties:
        code:
          type: string
          enum: [VALIDATION_ERROR, INSUFFICIENT_FUNDS, BALANCE_OVERFLOW,
                 INTERNAL_ERROR, LEGACY_UNAVAILABLE]
        message: { type: string }
        details: { type: object, additionalProperties: true }
      additionalProperties: false

  responses:
    BadRequest:
      description: |
        Requisição malformada: campo ausente, formato inválido ou valor fora
        da faixa representável pelo campo legado.
      content:
        application/json:
          schema: { $ref: '#/components/schemas/Error' }
    InternalError:
      description: Falha inesperada no adaptador ou no processamento.
      content:
        application/json:
          schema: { $ref: '#/components/schemas/Error' }
    LegacyUnavailable:
      description: |
        O componente legado (ou seu armazenamento de saldo) está indisponível.
        Nenhuma alteração de estado foi realizada.
      content:
        application/json:
          schema: { $ref: '#/components/schemas/Error' }
```

## Nota de decisões (reproduzida verbatim)

**O que é negócio e o que é interface.** O `MainProgram` é apenas um shell de terminal: menu, laço `PERFORM UNTIL`, leitura da opção e mensagem de saída. Nada disso entrou no contrato. A capacidade real está no `OperationsProgram` (três operações: `TOTAL `, `CREDIT`, `DEBIT `) e no `DataProgram` (persistência do saldo via `READ`/`WRITE`). A opção 4 (Exit) e a mensagem "Invalid choice" são controle de sessão de UI, sem correspondente REST — em HTTP, cada requisição é autocontida.

**Conta singleton, não coleção.** O legado tem exatamente uma conta implícita: um único `STORAGE-BALANCE` em `WORKING-STORAGE`, sem número de conta, sem titular, sem cliente. Inventar `/accounts/{id}` seria criar semântica que o código não possui e que o adaptador não teria como satisfazer. Modelei então o recurso singleton `/account`. Se e quando o legado (ou seu substituto) passar a suportar múltiplas contas, a evolução natural é `/accounts/{accountId}/balance`, mantendo os mesmos schemas.

**Verbos e formato dos recursos.** Consulta é `GET /account/balance` (segura e idempotente). Crédito e débito alteram estado e não são idempotentes, portanto são `POST`. Evitei um único endpoint genérico do tipo `POST /account/operation {type: CREDIT|DEBIT}`, que apenas replicaria em REST o despacho por string do COBOL: endpoints separados dão validação, códigos de erro e documentação específicos por operação, e é o que um consumidor moderno espera. Nomeei-os `/credits` e `/debits` (substantivos, operação como recurso criado) em vez de `/credit` e `/debit` (verbos), para permanecer dentro do estilo REST.

**Dinheiro como string decimal.** `PIC 9(6)V99` é decimal de ponto fixo, sem sinal, 6 dígitos inteiros e 2 decimais. JSON `number` seria interpretado como IEEE-754 por muitos clientes, introduzindo erro de arredondamento que o legado, por construção, não tem. Usei string com `pattern` `^\d{1,6}\.\d{2}$`, que codifica simultaneamente: não negatividade, precisão exata de 2 casas e limite superior 999999.99. Não incluí moeda, porque o legado não registra nenhuma — declarei isso explicitamente na descrição em vez de fixar arbitrariamente "BRL" ou "USD".

**Regra do débito, preservada literalmente.** O legado testa `IF FINAL-BALANCE >= AMOUNT`; portanto débito igual ao saldo é permitido e leva o saldo a `0.00`. Isso está documentado no contrato para que ninguém "corrija" a comparação para `>` na reimplementação. Saldo insuficiente não é erro de cliente malformado nem falha de servidor: é regra de negócio recusando uma requisição válida, daí `422` com código `INSUFFICIENT_FUNDS` em vez de `400`. E, como no legado, nenhuma escrita ocorre nesse caminho.

**Divergência deliberada: estouro no crédito.** O `ADD AMOUNT TO FINAL-BALANCE` não tem `ON SIZE ERROR`. Se o saldo passar de 999999.99, o COBOL trunca silenciosamente os dígitos mais significativos, produzindo um saldo absurdamente menor sem qualquer sinalização. Reproduzir esse comportamento em uma API pública seria propagar corrupção silenciosa de dados. Optei por recusar com `422 BALANCE_OVERFLOW` e registrei a divergência de forma visível na descrição do endpoint, para que seja uma decisão consciente e revisável, e não uma diferença acidental descoberta em produção.

**Valor zero aceito.** O legado aceita `AMOUNT` igual a zero em ambas as operações (crédito de 0 não muda nada; débito de 0 passa no teste `>=`). Mantive a faixa começando em `0.00` por fidelidade, em vez de exigir valor estritamente positivo. É um ponto legítimo para endurecer depois, se a área de negócio confirmar que zero não faz sentido.

**Persistência e concorrência.** O saldo do `DataProgram` vive em `WORKING-STORAGE`, ou seja, é estado em memória, inicializado em 1000.00 e perdido ao término do processo. O contrato não promete durabilidade nem a semeia com 1000.00: trata persistência como responsabilidade do adaptador (o valor inicial aparece apenas como exemplo). Da mesma forma, crédito e débito no legado são `READ` seguido de `WRITE` sem qualquer bloqueio — sequência não atômica. O contrato descreve cada operação como aplicada atomicamente sobre a conta única; cabe ao adaptador serializar o acesso (transação, lock ou fila). Por isso `previousBalance` e `balance` são devolvidos na mesma resposta: o cliente não precisa fazer um `GET` posterior, que poderia observar o efeito de outra requisição concorrente.

**Adições explicitamente marcadas como não presentes no legado.** O header opcional `Idempotency-Key` e as respostas `500` / `503` não têm origem no COBOL: derivam do fato de a operação passar a ser remota. Uma retentativa de rede em `POST /account/debits` sem chave de idempotência debitaria duas vezes. Marquei ambos claramente como concessões de modernização, para manter visível a fronteira entre o que veio do código e o que foi acrescentado.

**Não incluí:** autenticação/autorização, extrato ou histórico de transações, e identificação de usuário. O legado não tem nenhum desses conceitos — não há trilha de auditoria, apenas o saldo corrente sendo sobrescrito. São lacunas reais a decidir antes da exposição em produção (segurança é obrigatória em qualquer API financeira real), mas seriam invenção pura se derivadas deste código, e preferi deixá-las como decisões pendentes explícitas em vez de escondê-las dentro do contrato.
