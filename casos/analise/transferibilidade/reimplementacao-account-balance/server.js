// Reimplementação de referência do contrato `account-balance` — SEM COBOL.
//
// Papel no estudo: segunda implementação atrás do MESMO contrato
// (`account-balance/operationalization/openapi.yaml`), para exercitar a alegação
// de suíte transferível.
//
// Fidelidade deliberada:
//   - R-1 proteção contra descoberto com FRONTEIRA INCLUSIVA (saldo >= valor -> aceita);
//   - resultado bifurcado do débito em HTTP 200 (decisão D-3), com discriminador;
//   - tipo canônico MonetaryValue: >= 0, no máx. 2 casas, <= 999.999,99;
//   - saldo inicial 1000,00.
//
// Divergência deliberada — aritmética exata:
//   - opera em CENTAVOS INTEIROS. Não reproduz DIV-1 (truncamento do dígito de
//     milhão por `PIC 9(6)V99`) nem DIV-2 (perda de centavos no `ACCEPT`). Como
//     nenhum desses comportamentos aparece nos cenários projetados V-1..V-8 (foram
//     achados apenas por fuzzing), espera-se concordância total com o legado na
//     suíte — e discordância apenas sob fuzzing.
//
// GANCHO FORA DO CONTRATO: `POST /__test__/reset`.
//   A suíte reinicia a sessão antes de cada cenário. Contra o legado isso é feito
//   derrubando e subindo o processo COBOL. O contrato NÃO especifica nenhuma forma
//   de um cliente reiniciar o estado, então um backend externo não tem como oferecer
//   esse comportamento de modo padronizado. Este gancho existe para tornar a
//   dependência VISÍVEL, e é ele próprio um achado do experimento (ver o relatório).

const http = require('node:http');

const SALDO_INICIAL_CENTAVOS = 100000; // 1000,00
const MAX_CENTAVOS = 99999999;         // 999.999,99

let saldoCentavos = SALDO_INICIAL_CENTAVOS;

function paraCentavos(v) {
  if (typeof v !== 'number' || !Number.isFinite(v)) return null;
  const c = Math.round(v * 100);
  if (Math.abs(v * 100 - c) > 1e-6) return null; // mais de 2 casas decimais
  return c;
}

// Valida contra o tipo canônico MonetaryValue (Stage 5).
function validarValor(v) {
  const c = paraCentavos(v);
  if (c === null) return null;
  if (c < 0 || c > MAX_CENTAVOS) return null;
  return c;
}

const emReais = (c) => Number((c / 100).toFixed(2));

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

    if (req.method === 'GET' && url === '/balance') {
      return enviar(res, 200, { balance: emReais(saldoCentavos) });
    }

    if (req.method === 'POST' && url === '/__test__/reset') {
      saldoCentavos = SALDO_INICIAL_CENTAVOS;
      return enviar(res, 200, { balance: emReais(saldoCentavos) });
    }

    if (req.method === 'POST' && (url === '/balance/credit' || url === '/balance/debit')) {
      const corpo = await lerJson(req);
      if (corpo === null) return enviar(res, 400, { error: 'validation_error' });
      const valor = validarValor(corpo.amount);
      if (valor === null) return enviar(res, 400, { error: 'validation_error' });

      if (url === '/balance/credit') {
        // Aritmética exata: sem o truncamento de largura do campo legado (DIV-1).
        saldoCentavos += valor;
        return enviar(res, 200, { balance: emReais(saldoCentavos) });
      }

      // R-1: fronteira INCLUSIVA — saldo igual ao valor ainda aceita.
      if (saldoCentavos >= valor) {
        saldoCentavos -= valor;
        return enviar(res, 200, { status: 'accepted', newBalance: emReais(saldoCentavos) });
      }
      // Rejeição é resultado de negócio (D-3): HTTP 200, estado inalterado.
      return enviar(res, 200, { status: 'rejected', reason: 'insufficient_funds' });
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

module.exports = { criarServidor, iniciar };

if (require.main === module) {
  iniciar(process.env.PORT ? Number(process.env.PORT) : 3300).then(({ porta }) =>
    console.log(`Reimplementação account-balance (sem COBOL) ouvindo em http://localhost:${porta}`),
  );
}
