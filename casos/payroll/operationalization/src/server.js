// Camadas 1 e 3 (D-5): superfície HTTP conforme openapi.yaml + mapeamento.
// POST /payroll/calculations: valida (D-1) -> dirige o legado -> traduz.
// 200 PayrollResult (net observado, D-2) | 404 EmployeeNotFound | 400 ValidationError | 502 integração.

const http = require('node:http');
const { validatePayrollInput } = require('./validation');

function send(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(body));
}
function readJson(req) {
  return new Promise((resolve) => {
    let d = '';
    req.on('data', (c) => (d += c));
    req.on('end', () => {
      if (!d) return resolve({});
      try {
        resolve(JSON.parse(d));
      } catch {
        resolve(null);
      }
    });
  });
}

function createServer(legacyPort) {
  return http.createServer(async (req, res) => {
    try {
      const url = req.url.split('?')[0];
      if (req.method === 'POST' && url === '/payroll/calculations') {
        const body = await readJson(req);
        if (body === null) return send(res, 400, { error: 'validation_error', details: 'JSON inválido' });
        const reason = validatePayrollInput(body);
        if (reason) return send(res, 400, { error: 'validation_error', details: reason });

        const r = await legacyPort.calculate(body);
        if (r.status === 'employee_not_found') return send(res, 404, { error: 'employee_not_found' });
        // 200 com net observado do legado (D-2)
        return send(res, 200, { gross: r.gross, tax: r.tax, net: r.net });
      }
      return send(res, 404, { error: 'not_found' });
    } catch (e) {
      return send(res, 502, { error: 'integration_error', reason: e && e.message ? e.message : 'erro' });
    }
  });
}

module.exports = { createServer };
