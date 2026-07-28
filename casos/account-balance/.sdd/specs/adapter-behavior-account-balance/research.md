# Pesquisa e Decisões de Design — adapter-behavior-account-balance

## Sumário

- **Estágio**: 7 — Comportamento do Adaptador
- **Escopo de descoberta**: *integration-focused*. A implementação torna-se legítima, subordinada ao contrato. Legado read-only.
- **Achados-chave**:
  - o adaptador é um *wrapper* que executa o núcleo COBOL não modificado (bind Node→COBOL)
  - a regra `R-1` executa no legado; o adaptador apenas traduz o resultado
  - validação de esquema ocorre antes de invocar o legado

## Registro de Pesquisa

### Tópico 1: Estratégia de *wrapper* (legado read-only)

- **Contexto**: `legacy-code-policy.md` — o núcleo COBOL não é modificado.
- **Achados**: `MainProgram` é interativo (console); o adaptador não pode reusá-lo diretamente. `OperationsProgram`/`DataProgram` contêm a lógica e o estado.
- **Decisão**: o adaptador invoca o comportamento legado por binding, contornando o menu de console (C3), preservando a lógica de `OperationsProgram`/`DataProgram`. A camada de referência Node.js pode servir de superfície de execução; se usada como substituta do COBOL, é rotulada como referência (não-autoritativa).

### Tópico 2: Arquitetura em camadas (D-4)

- **Contexto**: separar transporte, validação, tradução e execução legada.
- **Decisão (D-4)**: cinco camadas — (1) rota HTTP, (2) validação de esquema, (3) adaptador/mapeador contrato↔legado, (4) binding Node→COBOL, (5) núcleo legado.
- **Implicações**: cada camada tem responsabilidade única; `R-1` reside na camada 5.

### Tópico 3: Tratamento de erros e borda

- **Contexto**: R5 exige distinguir validação, rejeição de negócio e falha de integração.
- **Decisão**: validação (camada 2) rejeita entrada inválida antes do legado (400); rejeição de débito (`R-1`, camada 5) vira 200 `DebitRejected`; indisponibilidade do binding/núcleo (camada 4/5) vira erro de integração controlado (5xx), distinto da rejeição de negócio.

## Avaliação de Padrão de Arquitetura (do documento)

| Opção | Descrição | Forças | Riscos/Limitações | Nota |
| --- | --- | --- | --- | --- |
| Wrapper em 5 camadas sobre COBOL não modificado | Transporte→validação→adaptador→binding→legado | Fiel ao legado; responsabilidades claras; testes contra contrato | Depende do binding | Escolhida |
| Reimplementar a lógica em Node | Porta do comportamento | Sem binding | Viola legado read-only / reintroduz risco semântico | Rejeitada |

## Decisões de Design

### Decisão: D-4 — Wrapper em cinco camadas

- **Escolha**: rota → validação → adaptador → binding → legado.
- **Justificativa**: separa transporte de tradução de execução; mantém `R-1` no legado.

### Decisão: Validação antes da invocação do legado

- **Escolha**: entradas inválidas (esquema `MonetaryValue`) são rejeitadas na camada 2, sem tocar o legado.
- **Justificativa**: 400 é erro de cliente; evita executar o legado com entrada inválida.

## Riscos e Mitigações

- Reinterpretar o contrato na implementação — Mitigação: adaptador subordinado; desvios viram `D-n`/revisão upstream.
- Mascarar defeito do legado — Mitigação: resposta deliberada a defeito = `D-n` (`legacy-code-policy.md`).
- Binding indisponível confundido com rejeição — Mitigação: erro de integração distinto (5xx).

## Referências

- `settings/rules/legacy-code-policy.md` — legado read-only, wrapper-first
- `settings/rules/validation-principles.md` — suíte transferível
- `steering/tech.md` — bind Node→COBOL; referência não-autoritativa
