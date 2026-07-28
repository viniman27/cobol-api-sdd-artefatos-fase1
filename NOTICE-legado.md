# Aviso de licenciamento dos sistemas COBOL legados

> **Escopo da licença deste repositório.** A [MIT](LICENSE) cobre apenas o
> trabalho próprio do autor: especificações SDD, adaptadores, suítes de teste,
> *harnesses* de *fuzzing*, instrumentos de análise e documentação. Ela **não**
> cobre os sistemas COBOL legados de terceiros, tratados a seguir.

Os três sistemas COBOL analisados na Fase 1 são de terceiros e **não são
redistribuídos neste repositório**. Eles são obtidos diretamente da origem, no
commit exato usado no estudo, por `scripts/fetch-legado.sh`, que em seguida
confere cada arquivo contra `scripts/MANIFEST-legado.sha256`.

## Situação de cada repositório

| Caso | Repositório de origem | Commit | Licença declarada |
|---|---|---|---|
| `account-balance` | [`tjsingh85/cobol-accounting-system`](https://github.com/tjsingh85/cobol-accounting-system) | `26841fe` | **nenhuma** |
| `payroll` | [`JAGADISHSUNILPEDNEKAR/Payroll_Management_System`](https://github.com/JAGADISHSUNILPEDNEKAR/Payroll_Management_System) | `433ea00` | MIT |
| `bams` | [`mikebharris/BAMS`](https://github.com/mikebharris/BAMS) | `a86d9ca` | GPL-3.0 |

## Por que não redistribuir

Três motivos, em ordem de peso:

1. **`cobol-accounting-system` não declara licença.** Sem licença explícita, o
   direito autoral padrão se aplica e não há permissão de redistribuição. Copiar
   esses arquivos para cá seria irregular.
2. **`BAMS` é GPL-3.0**, licença com efeito *copyleft*. Não redistribuir o
   código evita qualquer dúvida sobre o alcance da GPL sobre o *harness* COBOL
   escrito nesta pesquisa, que invoca o subprograma `createAuthCode` por `CALL`.
3. **Obter por script é metodologicamente superior.** A dissertação afirma
   (Seção 3.4) que os arquivos congelados conferem byte a byte com os commits
   indicados. Com `fetch-legado.sh`, essa afirmação deixa de ser uma asserção
   textual e passa a ser **executável por quem quiser conferir**.

## Uso feito nesta pesquisa

Os três sistemas foram usados sob política **read-only**: compilados a partir da
fonte não modificada (GnuCOBOL 3.2.0) e executados como oráculo de validação.
Defeitos encontrados foram **reportados e não corrigidos** (RQ6). Nenhum arquivo
legado foi alterado em nenhum momento do estudo.

Nenhum dos três projetos tem qualquer relação com esta pesquisa, e sua inclusão
não implica endosso dos autores originais.

## Se o upstream sair do ar

Os commits estão fixados, mas repositórios públicos podem ser removidos. Nesse
caso, `scripts/MANIFEST-legado.sha256` continua permitindo verificar a
integridade de qualquer cópia obtida por outra via (por exemplo, o
[Software Heritage](https://www.softwareheritage.org/), que arquiva
repositórios públicos do GitHub).
