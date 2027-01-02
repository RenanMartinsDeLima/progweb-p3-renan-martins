import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';

// --- Dublê do contas-service: só o cliente 2 tem conta ---
const contasFalso = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json');
  const contas = req.url === '/contas?clienteId=2' ? [{ id: 1, clienteId: 2 }] : [];
  res.end(JSON.stringify(contas));
});
await new Promise((resolve) => contasFalso.listen(0, resolve));

// --- A configuração vem ANTES de importar o app ---
process.env.CONTAS_URL = `http://localhost:${contasFalso.address().port}`;
process.env.DB_FILE = ':memory:';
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
  contasFalso.close();
  await sequelize.close();
});

const cadastrar = (corpo) => fetch(`${base}/clientes`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(corpo),
});

test('POST /clientes cadastra e devolve 201 com o id', async () => {
  const resposta = await cadastrar({ nome: 'Ana Lima', cpf: '111.111.111-11' });
  assert.equal(resposta.status, 201);
  const cliente = await resposta.json();
  assert.equal(cliente.id, 1);
  assert.equal(cliente.nome, 'Ana Lima');
});

test('POST /clientes recusa CPF repetido (409)', async () => {
  const resposta = await cadastrar({ nome: 'Outra Ana', cpf: '111.111.111-11' });
  assert.equal(resposta.status, 409);
});

test('POST /clientes sem nome devolve 400', async () => {
  const resposta = await cadastrar({ cpf: '222.222.222-22' });
  assert.equal(resposta.status, 400);
});

test('GET /clientes/:id de um cliente que não existe devolve 404', async () => {
  const resposta = await fetch(`${base}/clientes/999`);
  assert.equal(resposta.status, 404);
});

test('DELETE /clientes/:id recusa o cliente que tem conta (409)', async () => {
  await cadastrar({ nome: 'Bruno Sá', cpf: '333.333.333-33' }); // vira o cliente 2
  const resposta = await fetch(`${base}/clientes/2`, { method: 'DELETE' });
  assert.equal(resposta.status, 409);
});

test('DELETE /clientes/:id remove o cliente que não tem conta (204)', async () => {
  const resposta = await fetch(`${base}/clientes/1`, { method: 'DELETE' });
  assert.equal(resposta.status, 204);
  const busca = await fetch(`${base}/clientes/1`);
  assert.equal(busca.status, 404);
});
