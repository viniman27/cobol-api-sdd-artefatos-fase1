// Fiação (D-5): legado COBOL -> binding -> [validação/adaptador] -> HTTP.
const os = require('node:os');
const path = require('node:path');
const fs = require('node:fs');
const { PayrollLegacyPort } = require('./cobolBinding');
const { createServer } = require('./server');

const DEFAULT_EMPLOYEES = [{ id: 10001, name: 'TEST EMPLOYEE', dept: 'ENGINEERING', pos: 'DEV', baseSalary: 50000.0 }];

function startApp(port = 0, employees = DEFAULT_EMPLOYEES) {
  const workDir = fs.mkdtempSync(path.join(os.tmpdir(), 'payroll-work-'));
  const legacy = new PayrollLegacyPort(workDir);
  legacy.seedEmployees(employees); // preparação de ambiente (não é modificação de código)
  const server = createServer(legacy);
  return new Promise((resolve) => {
    server.listen(port, () => {
      resolve({
        server,
        legacy,
        workDir,
        port: server.address().port,
        async close() {
          await new Promise((r) => server.close(r));
          try {
            fs.rmSync(workDir, { recursive: true, force: true });
          } catch (_) {}
        },
      });
    });
  });
}

module.exports = { startApp };

if (require.main === module) {
  startApp(process.env.PORT ? Number(process.env.PORT) : 3100).then(({ port }) =>
    console.log(`Adaptador payroll ouvindo em http://localhost:${port} (wrapper Node->COBOL com login/menu)`),
  );
}
