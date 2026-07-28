// Camadas 4–5 do adaptador (D-4): binding Node->COBOL sobre o núcleo legado NÃO modificado.
//
// Estratégia (fiel ao estágio 7): mantém UM processo do menu legado (MainProgram) vivo
// e o dirige por stdin/stdout, preservando o estado de sessão em memória (C2). O legado
// não é alterado; o adaptador apenas traduz chamadas.
//
// Implementa a "porta de execução legada": getBalance(), credit(amount), debit(amount).
// As operações são serializadas (um processo = uma sessão singleton, D-1/C2).

const { spawn } = require('node:child_process');
const readline = require('node:readline');
const path = require('node:path');

const BIN = path.join(__dirname, '..', 'build', 'accountsys');

const RE_BALANCE = /Current balance:\s*([0-9]+\.[0-9]{2})/;
const RE_CREDITED = /Amount credited\. New balance:\s*([0-9]+\.[0-9]{2})/;
const RE_DEBITED = /Amount debited\. New balance:\s*([0-9]+\.[0-9]{2})/;
const RE_INSUFFICIENT = /Insufficient funds for this debit\./;

class CobolLegacyPort {
  constructor() {
    this.proc = null;
    this.rl = null;
    this.waiters = []; // fila de { match, resolve, reject }
    this.queue = Promise.resolve(); // mutex de serialização
  }

  start() {
    this.proc = spawn(BIN, [], { stdio: ['pipe', 'pipe', 'pipe'] });
    this.rl = readline.createInterface({ input: this.proc.stdout });
    this.rl.on('line', (line) => this._onLine(line));
    this.proc.on('exit', () => {
      // Rejeita quaisquer waiters pendentes se o legado morrer.
      for (const w of this.waiters) w.reject(new Error('legacy_unavailable'));
      this.waiters = [];
    });
    return this;
  }

  _onLine(line) {
    if (this.waiters.length === 0) return; // ignora ecos de menu/prompt
    const w = this.waiters[0];
    const result = w.match(line);
    if (result !== null) {
      this.waiters.shift();
      w.resolve(result);
    }
  }

  // Envia entradas e espera a primeira linha que casar com `match`.
  _run(inputs, match, timeoutMs = 5000) {
    this.queue = this.queue.then(
      () =>
        new Promise((resolve, reject) => {
          if (!this.proc || this.proc.exitCode !== null) {
            return reject(new Error('legacy_unavailable'));
          }
          const timer = setTimeout(() => {
            const idx = this.waiters.indexOf(waiter);
            if (idx >= 0) this.waiters.splice(idx, 1);
            reject(new Error('legacy_timeout'));
          }, timeoutMs);
          const waiter = {
            match,
            resolve: (v) => {
              clearTimeout(timer);
              resolve(v);
            },
            reject: (e) => {
              clearTimeout(timer);
              reject(e);
            },
          };
          this.waiters.push(waiter);
          for (const inp of inputs) this.proc.stdin.write(inp);
        }),
    );
    // Isola a cadeia do mutex de erros para não travar as próximas operações.
    const p = this.queue;
    this.queue = this.queue.catch(() => {});
    return p;
  }

  async getBalance() {
    const balance = await this._run(['1\n'], (line) => {
      const m = RE_BALANCE.exec(line);
      return m ? parseFloat(m[1]) : null;
    });
    return balance;
  }

  async credit(amount) {
    const balance = await this._run(['2\n', `${amount.toFixed(2)}\n`], (line) => {
      const m = RE_CREDITED.exec(line);
      return m ? parseFloat(m[1]) : null;
    });
    return balance;
  }

  async debit(amount) {
    const outcome = await this._run(['3\n', `${amount.toFixed(2)}\n`], (line) => {
      const m = RE_DEBITED.exec(line);
      if (m) return { status: 'accepted', newBalance: parseFloat(m[1]) };
      if (RE_INSUFFICIENT.test(line)) return { status: 'rejected' };
      return null;
    });
    return outcome;
  }

  async stop() {
    if (this.proc && this.proc.exitCode === null) {
      try {
        this.proc.stdin.write('4\n');
      } catch (_) {}
      this.proc.kill();
    }
    if (this.rl) this.rl.close();
  }
}

module.exports = { CobolLegacyPort };
