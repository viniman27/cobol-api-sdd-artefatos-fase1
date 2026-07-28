// Binding Node -> COBOL sobre o subprograma createAuthCode legado NÃO modificado.
//
// O oráculo é a EXECUÇÃO DO COBOL REAL: o harness (authGenHarness) faz `CALL "createAuthCode"`
// e emite cada código em uma linha. O legado semeia a partir do relógio (centésimo de segundo),
// então o modo escolhe a estratégia de amostragem:
//   - 'spread': espera o tick mudar entre chamadas (sementes distintas -> códigos variados)
//   - 'burst' : chamadas consecutivas (mesmo centésimo -> mesma semente -> colisão A-1)
// Nada do legado é alterado; o binding só orquestra o processo e lê a saída.

const { execFileSync } = require('node:child_process');
const path = require('node:path');
const fs = require('node:fs');

const BIN = path.join(__dirname, '..', 'build', 'authgen');

function ensureBuilt() {
  if (!fs.existsSync(BIN)) {
    throw new Error('binario_ausente: rode `npm run build` (compila createAuthCode legado + harness)');
  }
}

// Gera `count` códigos via COBOL real. Retorna array de strings (uma por código).
function generate(count, mode = 'spread', timeoutMs = 20000) {
  ensureBuilt();
  const out = execFileSync(BIN, [], {
    env: { ...process.env, GEN_MODE: mode.toUpperCase(), GEN_COUNT: String(count) },
    timeout: timeoutMs,
    encoding: 'utf8',
  });
  return out
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l.length > 0);
}

// Uma única geração (usada pela superfície HTTP POST /auth-codes).
function generateOne() {
  const codes = generate(1, 'spread');
  if (codes.length < 1) throw new Error('legado_sem_saida');
  return codes[0];
}

module.exports = { generate, generateOne, ensureBuilt, BIN };
