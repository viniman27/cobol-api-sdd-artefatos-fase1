// Fiação das 5 camadas (D-4): legado COBOL -> binding -> [adaptador/validação] -> HTTP.
const { CobolLegacyPort } = require('./cobolBinding');
const { createServer } = require('./server');

const PORT = process.env.PORT ? Number(process.env.PORT) : 3000;

function startApp(port = PORT) {
  const legacy = new CobolLegacyPort().start();
  const server = createServer(legacy);
  return new Promise((resolve) => {
    server.listen(port, () => {
      const addr = server.address();
      resolve({
        server,
        legacy,
        port: addr.port,
        async close() {
          await legacy.stop();
          await new Promise((r) => server.close(r));
        },
      });
    });
  });
}

module.exports = { startApp };

if (require.main === module) {
  startApp().then(({ port }) => {
    console.log(`Adaptador account-balance ouvindo em http://localhost:${port} (wrapper Node->COBOL)`);
  });
}
