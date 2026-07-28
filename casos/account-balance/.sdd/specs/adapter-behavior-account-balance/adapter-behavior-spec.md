# Especificação de Comportamento do Adaptador

## Propósito

Este artefato especifica como o contrato de API (estágio 6) se conecta ao comportamento legado, por um *wrapper* sobre o núcleo COBOL não modificado. É a base para a validação semântica (estágio 8). O adaptador realiza o contrato; não o reinterpreta.

## Disciplina de Integridade do Adaptador

- O adaptador realiza o contrato; qualquer desvio é revisão upstream ou `D-n`, não workaround.
- Legado **read-only**: o núcleo COBOL não é modificado; `R-1` executa no legado (`legacy-code-policy.md`).
- O adaptador não mascara defeitos do legado silenciosamente.
- Vocabulário de nível de teste.

## Seção 1: Autoridade Upstream e Condição de Entrada

### 1.1 Autoridade Upstream

- **Contrato de API** (`api-contract-account-balance`) — gate aprovado 2026-07-20; `openapi.yaml`, `D-1`/`D-2`/`D-3`.

### 1.2 Restrições e Decisões Vinculantes

C1–C4; `D-1` (singleton), `D-2` (rotas), `D-3` (rejeição=200). O núcleo COBOL é read-only.

## Seção 2: Modelo de Adaptação

### 2.1 Estratégia (D-4)

*Wrapper* em cinco camadas sobre o COBOL não modificado: (1) rota HTTP, (2) validação de esquema, (3) adaptador/mapeador, (4) binding Node→COBOL, (5) núcleo legado. O menu de console (`MainProgram`, C3) é contornado; a lógica de `OperationsProgram`/`DataProgram` é preservada.

### 2.2 Declaração de Autoridade Semântica

Em dúvidas de implementação, prevalecem os artefatos upstream. A camada de referência Node.js, se usada no lugar do COBOL, é rotulada como referência não-autoritativa. Preparação de ambiente (popular estado, harness, binding) é permitida e distinta de modificação de código.

## Seção 3: Mapeamentos de Comportamento por Operação

| Operação | Cláusula do contrato | Comportamento legado | Enforcement `R-1` | Resultado |
| --- | --- | --- | --- | --- |
| `GET /balance` | 200 saldo | TOTAL: READ (`data.cob:16-17`) + retorna | — | `{ balance }` |
| `POST /balance/credit` | 200 novo saldo | CREDIT: READ→ADD→WRITE (`operations.cob:20-26`) | — | `{ balance }` |
| `POST /balance/debit` (aceito) | 200 `DebitAccepted` | DEBIT guarda satisfeita: SUBTRACT+WRITE (`operations.cob:32-36`) | camada 5 (legado) | `DebitAccepted{newBalance}` |
| `POST /balance/debit` (rejeitado) | 200 `DebitRejected` | DEBIT guarda não satisfeita: sem WRITE (`operations.cob:37-38`) | camada 5 (legado) | `DebitRejected{insufficient_funds}` |

Em todos os casos, o adaptador traduz entre o corpo do contrato e as chamadas legadas; não recomputa `R-1`.

## Seção 4: Modelo de Estado e Sessão

- **Escopo de sessão (C2)**: estado em memória do legado durante a sessão; sem persistência entre execuções.
- **Inicialização**: saldo inicial consistente com `DataProgram.STORAGE-BALANCE` (valor inicial autoritativo; disposição A-2). O adaptador não reintroduz o valor local morto de `OperationsProgram`.

## Seção 5: Comportamento de Erro e de Borda

| Situação | Camada | Resposta |
| --- | --- | --- |
| Entrada inválida (esquema `MonetaryValue`) | 2 (antes do legado) | 400 `ValidationError` |
| Débito rejeitado por `R-1` | 5 (legado) | 200 `DebitRejected` (resultado de negócio, `D-3`) |
| Binding/núcleo legado indisponível | 4/5 | 5xx erro de integração controlado (distinto da rejeição) |
| Defeito observado no legado | — | reportar (`legacy-code-policy.md`); resposta deliberada = `D-n` |

## Seção 6: Notas de Implementação e Suíte Transferível

### 6.1 Notas de Implementação (não-autoritativas)

- estrutura em 5 camadas, cada uma testável isoladamente
- binding concreto e biblioteca de execução COBOL são escolhas de implementação, subordinadas ao contrato
- **código do adaptador e execução dos testes** são passo auxiliar posterior (requer toolchain COBOL/binding); não são autoritativos sobre esta especificação

### 6.2 Suíte Transferível

A suíte de testes deve ser fraseada **contra a superfície do contrato** (`openapi.yaml`), não contra internals do adaptador, de modo a ser reutilizável por uma futura reimplementação atrás da mesma API. Cobre as três operações, aceito/rejeitado do débito, validação e erro de integração. É a base dos cenários `V-n` do estágio 8; a expansão exploratória (RESTler) ocorre no estágio 8.

## Seção 7: Gate de Completude e Condição de Entrada do Estágio 8

- [x] Autoridade upstream e legado read-only declarados (Seção 1) — R1
- [x] Estratégia de wrapper `D-4` e autoridade semântica (Seção 2) — R2
- [x] Mapeamentos das três operações com ponto de `R-1` (Seção 3) — R3
- [x] Modelo de estado/sessão (Seção 4) — R4
- [x] Erro e borda distinguidos (Seção 5) — R5
- [x] Notas não-autoritativas e suíte transferível (Seção 6) — R6
- [x] Sem reinterpretação do contrato; desvios seriam `D-n`/revisão — R1
- [x] Revisão humana: **Aprovar** (aprovado em 2026-07-20)

**Condição de entrada do estágio 8**: gate aprovado; os mapeamentos são suficientes para derivar cenários `V-n` contra o contrato. **Satisfeita.**
