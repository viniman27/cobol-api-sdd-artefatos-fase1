// Fiação: subprograma COBOL legado (createAuthCode) -> binding -> HTTP.
const { createServer } = require('./server');
const binding = require('./cobolBinding');

function startApp(port = 0) {
  binding.ensureBuilt();
  const server = createServer(binding);
  return new Promise((resolve) => {
    server.listen(port, () => {
      const addr = server.address();
      resolve({
        server,
        port: addr.port,
        url: `http://127.0.0.1:${addr.port}`,
        close: () => new Promise((r) => server.close(r)),
      });
    });
  });
}

if (require.main === module) {
  startApp(process.env.PORT ? Number(process.env.PORT) : 3000).then(({ url }) => {
    console.log(`Auth Code API (BAMS) ouvindo em ${url} — POST /auth-codes`);
  });
}

module.exports = { startApp };
