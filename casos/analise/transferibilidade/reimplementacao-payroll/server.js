// Reimplementação de referência do contrato `payroll` — SEM COBOL.
//
// Papel no estudo: servir de SEGUNDA implementação atrás do MESMO contrato
// (`payroll/operationalization/openapi.yaml`), para exercitar empiricamente a
// alegação de que a suíte de validação é TRANSFERÍVEL.
//
// Fidelidade deliberada:
//   - implementa R-1..R-4 exatamente como reconstruídas no Stage 4, incluindo a
//     convenção de TRUNCAMENTO do imposto (COMPUTE sem ROUNDED);
//   - replica a camada de validação de entrada (Stage 5/6) e os códigos 200/400/404.
//
// Divergência deliberada — UMA só, isolada:
//   - o líquido é representado COM SINAL. Onde o legado expõe |net| por conta de
//     `WS-CALC-NET PIC 9(7)V99` sem `S` (DIV-1), esta implementação expõe o valor
//     matemático correto (negativo quando as deduções excedem o líquido).
//
// Isso torna a execução um teste de discriminação: a suíte deve concordar em tudo
// que é contrato e discordar exatamente onde a implementação corrige o legado.

const http = require('node:http');

const TAXA_IMPOSTO = 0.10;      // R-3
const VALOR_HORA_EXTRA = 100.0; // R-1

const FUNCIONARIOS = new Map([[10001, { id: 10001, nome: 'TEST EMPLOYEE', salarioBase: 50000.0 }]]);

// Trunca para 2 casas (equivalente a COMPUTE sem ROUNDED em PIC ...V99).
// Opera em centavos inteiros para evitar erro de ponto flutuante binário.
function truncar2(valor) {
  const sinal = valor < 0 ? -1 : 1;
  return (sinal * Math.floor(Math.abs(valor) * 100 + 1e-9)) / 100;
}

function ehMonetario(v) {
  return typeof v === 'number' && Number.isFinite(v) && v >= 0 &&
    Math.round(v * 100) === Number((v * 100).toFixed(0));
}
function ehInteiro(v, min, max) {
  return typeof v === 'number' && Number.isInteger(v) && v >= min && v <= max;
}

function validar(b) {
  if (typeof b !== 'object' || b === null) return 'corpo inválido';
  if (!ehInteiro(b.employeeId, 0, 99999)) return 'employeeId 0..99999';
  if (!ehInteiro(b.daysWorked, 1, 31)) return 'daysWorked 1..31';
  if (typeof b.overtimeHours !== 'number' || b.overtimeHours < 0) return 'overtimeHours >= 0';
  if (!ehMonetario(b.bonus)) return 'bonus MonetaryValue';
  if (!ehMonetario(b.deductions)) return 'deductions MonetaryValue';
  if (!ehInteiro(b.month, 1, 12)) return 'month 1..12';
  if (!ehInteiro(b.year, 1900, 9999)) return 'year 1900..9999';
  return null;
}

function calcular(func, entrada) {
  const horaExtra = truncar2(entrada.overtimeHours * VALOR_HORA_EXTRA);        // R-1
  const bruto = truncar2(func.salarioBase + horaExtra + entrada.bonus);        // R-2
  const imposto = truncar2(bruto * TAXA_IMPOSTO);                              // R-3 (trunca)
  const liquido = truncar2(bruto - imposto - entrada.deductions);              // R-4
  // DIVERGÊNCIA DELIBERADA: devolve o líquido COM SINAL (o legado devolveria |liquido|).
  return { gross: bruto, tax: imposto, net: liquido };
}

function enviar(res, status, corpo) {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(corpo));
}

function lerJson(req) {
  return new Promise((resolve) => {
    let d = '';
    req.on('data', (c) => (d += c));
    req.on('end', () => {
      if (!d) return resolve({});
      try { resolve(JSON.parse(d)); } catch { resolve(null); }
    });
  });
}

function criarServidor() {
  return http.createServer(async (req, res) => {
    const url = req.url.split('?')[0];
    if (req.method === 'POST' && url === '/payroll/calculations') {
      const corpo = await lerJson(req);
      if (corpo === null) return enviar(res, 400, { error: 'validation_error', details: 'JSON inválido' });
      const motivo = validar(corpo);
      if (motivo) return enviar(res, 400, { error: 'validation_error', details: motivo });
      const func = FUNCIONARIOS.get(corpo.employeeId);
      if (!func) return enviar(res, 404, { error: 'employee_not_found' });
      return enviar(res, 200, calcular(func, corpo));
    }
    return enviar(res, 404, { error: 'not_found' });
  });
}

function iniciar(porta = 0) {
  const servidor = criarServidor();
  return new Promise((resolve) => {
    servidor.listen(porta, () =>
      resolve({
        porta: servidor.address().port,
        close: () => new Promise((r) => servidor.close(r)),
      }),
    );
  });
}

module.exports = { criarServidor, iniciar, calcular };

if (require.main === module) {
  iniciar(process.env.PORT ? Number(process.env.PORT) : 3200).then(({ porta }) =>
    console.log(`Reimplementação payroll (sem COBOL) ouvindo em http://localhost:${porta}`),
  );
}
