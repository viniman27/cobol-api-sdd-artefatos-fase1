# Disciplina de evidência — regras adotadas em 2026-07-27

Estas regras resultaram da revisão crítica da dissertação de qualificação e passam a
governar como resultados são reportados neste projeto, incluindo a Fase 2. São uma
extensão da disciplina terminológica de nível de teste já adotada (ver
`steering/glossary.md` de cada caso): aquela regula o **vocabulário** das alegações;
esta regula a **contabilidade** da evidência que as sustenta.

## R-E1 — Separar achados por força probatória

Nunca reportar sob um único número achados com naturezas de atribuição diferentes.

Um achado é **atribuível ao legado** quando sua causa-raiz é identificável no
código-fonte e independe do ambiente de execução. Um achado cuja causa possa estar no
compilador, no *runtime* ou no protocolo de I/O é de **atribuição pendente** até ser
reproduzido em outro ambiente.

> Caso motivador: das 103 anomalias do `account-balance`, 20 (DIV-1, largura de campo)
> são atribuíveis ao legado; 83 (DIV-2, `ACCEPT` de console) podem ser artefato do
> GnuCOBOL 3.2. Reportar "103 achados de legado" inflava a evidência em 5×.

## R-E2 — Sempre reportar o orçamento junto com a contagem

Contagens de achados de campanhas exploratórias só têm significado acompanhadas do
orçamento (iterações, semente) e da unidade de medida. Comparações entre casos exigem
taxa normalizada, não contagem bruta — e são inválidas quando as unidades diferem.

> Caso motivador: 103, 3 e 28 achados vinham de campanhas de 300, 60 e 30 execuções,
> sendo a última em unidade distinta (colisões em um conjunto). O gráfico comparativo
> foi removido da dissertação.

## R-E3 — Declarar a proveniência do instrumento de verificação

Quando o verificador, o contrato e a implementação são produzidos pelo mesmo processo,
o resultado é **autoconsistência**, não atestação independente. Isso deve ser dito no
mesmo parágrafo em que o resultado aparece, não em uma seção de limitações distante.

> Caso motivador: "0 violações de contrato" era apresentado como evidência de que o
> adaptador é fiel. O harness foi escrito no mesmo pipeline que escreveu o contrato.

## R-E4 — Distinguir seleção de descoberta

Ao relatar um contraste entre casos, registrar explicitamente o que se sabia **antes**
da seleção e o que emergiu **durante** a execução. Um contraste reconhecido *a
posteriori* é legítimo, mas não pode ser apresentado como capacidade preditiva.

> Caso motivador: a coluna "contraste projetado" da tabela de casos sugeria que os
> sistemas haviam sido escolhidos pelos defeitos que continham. Não foram: os critérios
> foram estruturais, e o eixo comparativo foi percebido depois.

## R-E5 — Marcar cenários de caracterização de legado

No artefato de validação, distinguir cenários de **conformidade com o contrato** de
cenários de **caracterização de comportamento legado**. Os primeiros transferem como
critério de aceitação para qualquer implementação; os segundos, não — eles codificam um
comportamento observado e falham, por construção, contra uma reimplementação corrigida.
Contra um *backend* novo, funcionam como detectores de mudança.

> Caso motivador: V-7 do `payroll` codifica DIV-1. Contra a reimplementação corrigida,
> falhou — corretamente. Sem a marcação, seria lido como regressão.

## R-E6 — Toda propriedade alegada precisa de um procedimento que a exercite

Uma propriedade afirmada de um artefato e nunca exercida não é um resultado; é uma
hipótese. Antes de afirmar, escrever o procedimento que a testaria — e executá-lo, ou
declarar que não foi executado.

> Caso motivador: a transferibilidade da suíte era afirmada em três pontos do texto e
> nunca havia sido testada. Ao ser testada, passou — mas revelou que o contrato não
> especifica o gerenciamento de estado de que a suíte depende.

## R-E7 — Questão comparativa exige braço de comparação

Se uma questão de pesquisa é formulada como comparação ("reduz X *frente a* Y"), ela
não pode ser respondida apenas executando X. Ou se executa Y, ou se reformula a questão
para o que o desenho sustenta, ou se declara a resposta como parcial e se pré-registra
o braço ausente.

> Caso motivador: RQ2. O protocolo do braço ausente está em `analise/baseline-rq2/`,
> pré-registrado com prompt congelado e rubrica, antes de qualquer execução.

## Aplicação

Estas regras valem para artefatos do Stage 8, para o texto da dissertação e para
qualquer relatório derivado. Em caso de conflito com a formulação de um artefato
anterior a 2026-07-27, prevalece a regra — e o artefato antigo recebe uma nota de
revisão datada, sem reescrita silenciosa do histórico.
