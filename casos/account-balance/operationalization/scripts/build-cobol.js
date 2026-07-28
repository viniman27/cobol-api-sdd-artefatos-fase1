// Compila o núcleo COBOL NÃO MODIFICADO (legado read-only) em um executável.
// Não altera nenhum arquivo .cob: apenas compila o legado congelado em legacy-cobol/.
const { execFileSync } = require('node:child_process');
const path = require('node:path');
const fs = require('node:fs');

const root = path.resolve(__dirname, '..', '..');
const legacyDir = path.join(root, 'legacy-cobol');
const outDir = path.join(__dirname, '..', 'build');
const out = path.join(outDir, 'accountsys');

fs.mkdirSync(outDir, { recursive: true });

const sources = ['main.cob', 'operations.cob', 'data.cob'].map((f) => path.join(legacyDir, f));
for (const s of sources) {
  if (!fs.existsSync(s)) {
    console.error(`Fonte legada ausente: ${s}`);
    process.exit(1);
  }
}

try {
  // -x: executável; -free: aceita a indentação do fonte; legado permanece intocado.
  execFileSync('cobc', ['-x', '-free', '-o', out, ...sources], { stdio: 'inherit' });
  console.log(`COBOL compilado (legado não modificado) -> ${out}`);
} catch (e) {
  console.error('Falha ao compilar. GnuCOBOL (cobc) está instalado?');
  process.exit(1);
}
