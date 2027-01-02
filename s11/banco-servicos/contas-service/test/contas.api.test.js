import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';

// --- Dublê do clientes-service: só conhece o cliente 1 ---
// O teste do contas-service não depende de o outro serviço estar no ar.
const clientesFalso = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json');
  if (req.url === '/clientes/1') return res.end(JSON.stringify({ id: 1, nome: 'Ana Lima' }));
  res.statusCode = 404;
  res.end(JSON.stringify({ erro: 'Cliente não encontrado' }));
});
await new Promise((resolve) => clientesFalso.listen(0, resolve)); // porta 0: o sistema escolhe

// --- A configuração vem ANTES de importar o app: o config.js lê as variáveis na carga ---
process.env.CLIENTES_URL = `http://localhost:${clientesFalso.address().port}`;
process.env.DB_FILE = ':memory:'; // banco em memória: nasce vazio a cada execução
process.env.TIMEOUT_MS = '500';

const { default: app } = await import('../src/app.js');
const { sequelize } = await import('../src/db.js');

let servidor;
let base;

before(async () => {
  await sequelize.sync();
  servidor = app.listen(0);
  await new Promise((resolve) => servidor.once('listening', resolve));
  base = `http://localhost:${servidor.address().port}`;
});

after(async () => {
  servidor.close();
  if (clientesFalso.listening) clientesFalso.close();
  await sequelize.close();
});

const abrirConta = (corpo) => fetch(`${base}/contas`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(corpo),
});

test('GET /contas começa com a lista vazia', async () => {
  const resposta = await fetch(`${base}/contas`);
  assert.equal(resposta.status, 200);
  assert.deepEqual(await resposta.json(), []);
});

test('POST /contas abre a conta de um cliente que existe (201)', async () => {
  const resposta = await abrirConta({ tipo: 'corrente', saldo: 100, clienteId: 1 });
  assert.equal(resposta.status, 201);
  const conta = await resposta.json();
  assert.equal(conta.clienteId, 1);
  assert.equal(conta.saldo, 100);
});

test('POST /contas recusa um cliente que não existe (422)', async () => {
  const resposta = await abrirConta({ tipo: 'corrente', saldo: 100, clienteId: 999 });
  assert.equal(resposta.status, 422);
  assert.deepEqual(await resposta.json(), { erro: 'Cliente informado não existe' });
});

test('POST /contas sem os campos obrigatórios devolve 400', async () => {
  const resposta = await abrirConta({ tipo: 'corrente' });
  assert.equal(resposta.status, 400);
});

test('GET /contas/:id de uma conta que não existe devolve 404', async () => {
  const resposta = await fetch(`${base}/contas/999`);
  assert.equal(resposta.status, 404);
});

// Este teste derruba o dublê. Por isso, é o último do arquivo.
test('POST /contas devolve 503 quando o clientes-service não responde', async () => {
  const listar = async () => (await fetch(`${base}/contas`)).json();
  const antes = (await listar()).length;
  await new Promise((resolve) => clientesFalso.close(resolve));

  const resposta = await abrirConta({ tipo: 'corrente', saldo: 100, clienteId: 1 });

  assert.equal(resposta.status, 503);
  assert.equal((await listar()).length, antes); // nada foi gravado, e o serviço segue no ar
});
