# Pesquisa e Decisões de Design — adapter-behavior-payroll-processing

## Sumário

- **Estágio**: 7 — Comportamento do Adaptador (run Payroll)
- **Escopo**: *integration-focused*; a implementação torna-se legítima, subordinada ao contrato. Legado read-only.
- **Achados-chave**:
  - o binding precisa autenticar e navegar menus (mais que o account-balance)
  - o estado é em arquivos flat; a pré-condição de funcionário exige semear `employee.dat`
  - cada request de cálculo é uma sessão que dirige o menu de folha uma vez

## Registro de Pesquisa

### Tópico 1: Estratégia de wrapper (D-5)

- **Decisão (D-5)**: wrapper em 5 camadas — (1) rota HTTP, (2) validação `D-1`, (3) adaptador/mapeador, (4) binding Node→COBOL que **faz login e navega** (principal → 2 → payroll processing), (5) núcleo COBOL não modificado.
- **Racional**: o legado é interativo e autenticado; o binding reproduz a navegação sem alterar o COBOL.

### Tópico 2: Estado em arquivos flat e pré-condição

- **Contexto**: `employee.dat` (pré-condição) e `payroll.dat` (escrita); persistem entre execuções.
- **Decisão**: preparação de ambiente por teste — semear `employee.dat` com um funcionário conhecido e usar um diretório de trabalho isolado (arquivos limpos por execução). Isso é ambiente, não modificação de código.

### Tópico 3: Erro/borda

- validação (`D-1`) antes do legado (400); "Employee not found!" → 404; net observado (`D-2`); binding indisponível → erro de integração; net anômalo **não** mascarado.

## Decisões de Design

### D-5 — Wrapper em 5 camadas com binding que autentica e navega o menu

## Riscos e Mitigações

- Estado de arquivo poluído entre testes — Mitigação: diretório isolado + seed por teste.
- Reinterpretar o contrato — Mitigação: adaptador subordinado; desvios = `D-n`.
- Mascarar net anômalo — Mitigação: expor o observado (`D-2`).

## Referências

- `settings/rules/legacy-code-policy.md`, `validation-principles.md`, `steering/tech.md`
