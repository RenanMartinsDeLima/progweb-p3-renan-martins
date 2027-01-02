import { test } from 'node:test';
import assert from 'node:assert/strict';
import { comRetry } from '../src/utils/comRetry.js';

// Teste de unidade: uma função só, sem rede e sem banco.
// baseMs: 1 deixa a espera entre as tentativas em 1 ms, para o teste ser rápido.

test('devolve o resultado quando a operação dá certo de primeira', async () => {
  let chamadas = 0;
  const operacao = async () => { chamadas++; return 'ok'; };

  const resultado = await comRetry(operacao, { baseMs: 1 });

  assert.equal(resultado, 'ok');
  assert.equal(chamadas, 1);
});

test('tenta de novo quando a operação falha e depois dá certo', async () => {
  let chamadas = 0;
  const operacao = async () => {
    chamadas++;
    if (chamadas < 3) throw new Error('falha passageira');
    return 'ok';
  };

  const resultado = await comRetry(operacao, { tentativas: 3, baseMs: 1 });

  assert.equal(resultado, 'ok');
  assert.equal(chamadas, 3);
});

test('desiste depois do número máximo de tentativas', async () => {
  let chamadas = 0;
  const operacao = async () => { chamadas++; throw new Error('sempre falha'); };

  await assert.rejects(
    comRetry(operacao, { tentativas: 3, baseMs: 1 }),
    { message: 'sempre falha' },
  );
  assert.equal(chamadas, 3);
});
