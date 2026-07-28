// Superfície HTTP conforme openapi.yaml (Stage 6): POST /auth-codes -> 201 { authCode }.
// Dirige o subprograma createAuthCode legado (via binding) e traduz a saída.
// O contrato promete apenas o FORMATO (D-1); a superfície não asserta unicidade.
const http = require('node:http');
const { isValidAuthCode } = require('./validation');

function send(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(body));
}

function createServer(port) {
  return http.createServer((req, res) => {
    try {
      const url = req.url.split('?')[0];
      if (req.method === 'POST' && url === '/auth-codes') {
        const authCode = port.generateOne();
        // Guarda de contrato: a superfície nunca emite um código fora do formato.
        if (!isValidAuthCode(authCode)) {
          return send(res, 502, { error: 'integration_error', reason: 'codigo_fora_do_formato', observed: authCode });
        }
        return send(res, 201, { authCode });
      }
      return send(res, 404, { error: 'not_found' });
    } catch (e) {
      return send(res, 502, { error: 'integration_error', reason: e && e.message ? e.message : 'erro' });
    }
  });
}

module.exports = { createServer };
