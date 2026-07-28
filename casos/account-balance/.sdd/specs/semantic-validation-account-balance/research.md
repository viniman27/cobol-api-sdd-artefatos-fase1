# Pesquisa e Decisões de Design — semantic-validation-account-balance

## Sumário

- **Estágio**: 8 — Validação Semântica
- **Escopo de descoberta**: *integration-focused*; escolha de oráculos, desenho de cenários `V-n`, definição da expansão exploratória.
- **Achados-chave**:
  - o ambiente desta execução não tem toolchain COBOL rodando; o oráculo primário é o **contrato revisado + evidência ancorada**, com a camada de referência Node.js como oráculo de execução rotulado
  - os cenários cobrem as 3 operações, aceito/rejeitado do débito e validação
  - RESTler sobre o `openapi.yaml` é a expansão exploratória natural

## Registro de Pesquisa

### Tópico 1: Escolha de oráculos (limitação honesta)

- **Contexto**: `validation-principles.md` ordena os oráculos: execução legada > evidência ancorada > contrato revisado > semântica revisada.
- **Achados**: sem execução direta do COBOL neste ambiente. A validação apoia-se no contrato revisado e na evidência `E-n`; a camada de referência Node.js pode executar cenários, mas é rotulada como referência (peso menor).
- **Implicações**: a conformidade é declarada **para os cenários validados contra o contrato/referência**, com a limitação "não executado contra o COBOL diretamente" explicitada — a mesma limitação registrada na Fase 1.

### Tópico 2: Desenho de cenários `V-n`

- **Contexto**: cada cenário deriva de um elemento upstream.
- **Decisão**: grupos por operação/regra — consulta (§4.1 contrato), crédito (§4.2), débito aceito/rejeitado (§4.3 + R-1), validação (`MonetaryValue`).
- **Implicações**: cenários fraseados contra o contrato (transferíveis).

### Tópico 3: Expansão exploratória (RESTler)

- **Contexto**: `tech.md`/`validation-principles.md` — RESTler consome OpenAPI, é stateful, acha 500s e problemas via checkers.
- **Decisão**: RESTler sobre `openapi.yaml` como mecanismo exploratório; resultados rotulados como exploratórios; achado no comportamento legado → `legacy-code-policy.md`.
- **Implicações**: fuzzing pode expor defeitos antigos do COBOL — reportados, não corrigidos.

## Avaliação de Padrão de Arquitetura (do documento)

| Opção | Descrição | Forças | Riscos/Limitações | Nota |
| --- | --- | --- | --- | --- |
| Plano (spec) + Relatório separados | Cenários/oráculos no plano; resultados no relatório | Evita racionalização post-hoc; escopo honesto | — | Escolhida |
| Documento único | Plano e resultados juntos | Menos arquivos | Confunde plano com resultado | Rejeitada |

## Decisões de Design

### Decisão: Oráculo primário = contrato revisado + evidência (limitação explícita)

- **Escolha**: validar contra o contrato/`E-n` e a referência rotulada; declarar a limitação de não executar o COBOL diretamente.
- **Justificativa**: fidelidade ao ambiente; honestidade de escopo (`validation-principles.md`).

### Decisão: RESTler como expansão exploratória

- **Escolha**: fuzzing stateful sobre `openapi.yaml`.
- **Justificativa**: explora a superfície além dos cenários desenhados; achados de legado roteados à política de defeitos.

## Riscos e Mitigações

- Overclaim de conformidade — Mitigação: vocabulário nível-teste + escopo explícito + limitação de oráculo.
- Cenário depender de ambiguidade aberta — Mitigação: excluir ou marcar exploratório (A-1/A-2 já dispostas).
- Divergência de origem legada tratada como defeito do adaptador — Mitigação: registro `DIV-n` com origem provável.

## Referências

- `settings/rules/validation-principles.md` — oráculos, divergências, vocabulário
- `settings/rules/legacy-code-policy.md` — defeitos reportados
- `reference-restler` / `steering/tech.md` — RESTler
