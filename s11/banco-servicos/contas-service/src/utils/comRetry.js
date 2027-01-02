import { TENTATIVAS } from '../config.js';

const esperar = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Repete uma operação que falhou, esperando cada vez mais entre as tentativas.
// Use só em operações idempotentes: aquelas em que repetir não muda o resultado.
export async function comRetry(operacao, { tentativas = TENTATIVAS, baseMs = 200 } = {}) {
  for (let n = 1; ; n++) {
    try {
      return await operacao();
    } catch (e) {
      if (n >= tentativas) throw e; // acabaram as tentativas: devolve o erro
      // Backoff exponencial: o teto dobra a cada tentativa (200, 400, 800 ms...).
      // Jitter: a espera é sorteada entre 0 e o teto, para os clientes não voltarem juntos.
      const teto = baseMs * 2 ** (n - 1);
      const espera = Math.round(Math.random() * teto);
      console.warn(`↻ tentativa ${n} falhou (${e.message}). Nova tentativa em ${espera} ms`);
      await esperar(espera);
    }
  }
}
