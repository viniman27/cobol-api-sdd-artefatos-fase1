# Pesquisa e Decisões de Design — adapter-behavior-auth-code-generation

## Sumário

- **Estágio**: 7 — Adaptador (run BAMS)
- **Escopo**: *integration-focused*; implementação legítima, subordinada ao contrato. Legado read-only.
- **Achados-chave**:
  - `createAuthCode` é subprograma (`CALL USING`) → precisa de um driver para ser executado
  - o repo já fornece um driver de teste (`createAuthCodeTest`) — o harness segue o mesmo padrão
  - a capacidade é sem estado e não-determinística

## Registro de Pesquisa

### Tópico 1: Estratégia de wrapper (D-4)

- **Decisão (D-4)**: wrapper em camadas — (1) rota HTTP, (2) adaptador/mapeador, (3) binding Node→COBOL, (4) **harness** COBOL (driver que `CALL 'createAuthCode' USING code` e `DISPLAY code`), (5) núcleo `createAuthCode` **não modificado**.
- **Racional**: o subprograma não tem `main`; o harness (análogo ao `createAuthCodeTest` do repo) o executa sem alterar o núcleo — ambiente/driver, não modificação.

### Tópico 2: Sem estado; não-determinismo

- cada request executa uma geração independente; o seed é do relógio (legado). O adaptador não gerencia seed.

### Tópico 3: Erro/borda

- indisponibilidade do binding ou saída fora de `^[0-9A-F]{6}$` → erro de integração; propriedades (unicidade/distribuição) não mascaradas.

## Decisões de Design

### D-4 — Wrapper em camadas com harness COBOL que CALL o subprograma legado não modificado

## Riscos e Mitigações

- Modificar o núcleo — Mitigação: harness é driver adicional; `createAuthCode.cbl` intocado.
- Reinterpretar o contrato — Mitigação: adaptador subordinado.

## Referências

- `legacy-code-policy.md`, `validation-principles.md`, `steering/tech.md`
