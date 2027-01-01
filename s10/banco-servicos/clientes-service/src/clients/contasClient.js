import { CONTAS_URL, TIMEOUT_MS } from '../config.js';
import { erro } from '../utils/erro.js';
import { comRetry } from '../utils/comRetry.js';

// Uma consulta ao contas-service, com tempo máximo de espera.
async function consultar(clienteId) {
  const resposta = await fetch(`${CONTAS_URL}/contas?clienteId=${clienteId}`, {
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!resposta.ok) throw new Error(`contas-service respondeu ${resposta.status}`);
  return resposta.json();
}

export const contasClient = {
  // Devolve a lista de contas do cliente (vazia, se ele não tiver nenhuma).
  // Se o contas-service não responder, o erro é 503, e o cliente NÃO é removido.
  async listarPorCliente(clienteId) {
    try {
      return await comRetry(() => consultar(clienteId));
    } catch (e) {
      console.error(`⚠️  contas-service indisponível (${e.name}: ${e.message})`);
      throw erro(503, 'Serviço de contas indisponível. Tente de novo em instantes.');
    }
  },
};
