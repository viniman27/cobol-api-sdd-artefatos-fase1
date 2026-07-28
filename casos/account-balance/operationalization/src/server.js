// Camada 1 do adaptador (D-4): superfície HTTP conforme openapi.yaml.
// Rotas: GET /balance, POST /balance/credit, POST /balance/debit (recurso singleton, D-1/D-2).
// Estratégia de erros (D-3): validação -> 400; rejeição de débito -> 200; legado indisponível -> 502.

const http = require('node:http');
const { validateMonetaryValue } = require('./validation');
const { toBalanceResponse, toDebitOutcome } = require('./mapper');

function send(res, status, body) {
  const payload = JSON.stringify(body);
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(payload);
}

function validationError(res, details) {
  send(res, 400, { error: 'validation_error', details });
}

function readJson(req) {
  return new Promise((resolve) => {
    let data = '';
    req.on('data', (c) => (data += c));
    req.on('end', () => {
      if (!data) return resolve({});
      try {
        resolve(JSON.parse(data));
      } catch (_) {
        resolve(null); // corpo inválido
      }
    });
  });
}

function createServer(legacyPort) {
  return http.createServer(async (req, res) => {
    try {
      const url = req.url.split('?')[0];

      if (req.method === 'GET' && url === '/balance') {
        const balance = await legacyPort.getBalance();
        return send(res, 200, toBalanceResponse(balance));
      }

      if (req.method === 'POST' && (url === '/balance/credit' || url === '/balance/debit')) {
        const body = await readJson(req);
        if (body === null) return validationError(res, 'corpo JSON inválido');
        const amount = body.amount;
        if (!validateMonetaryValue(amount)) {
          return validationError(res, 'amount deve ser MonetaryValue (>=0, 2 casas, max 999999.99)');
        }
        if (url === '/balance/credit') {
          const balance = await legacyPort.credit(amount);
          return send(res, 200, toBalanceResponse(balance));
        }
        const outcome = await legacyPort.debit(amount);
        return send(res, 200, toDebitOutcome(outcome)); // rejeição = 200 (D-3)
      }

      return send(res, 404, { error: 'not_found' });
    } catch (e) {
      // legado/binding indisponível ou timeout -> erro de integração controlado (distinto da rejeição)
      const reason = e && e.message ? e.message : 'integration_error';
      return send(res, 502, { error: 'integration_error', reason });
    }
  });
}

module.exports = { createServer };
