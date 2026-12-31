import { CLIENTE_URL, TIMEOUT_MS } from '../config.js';
import { erro } from '../utils/erro.js';
import { comRetry } from '../utils/comRetry.js';

// Uma consulta ao cliente-service, com tempo máximo de espera.
async function consultar(id) {
  const resposta = await fetch(`${CLIENTE_URL}/clientes/${id}`, {
    signal: AbortSignal.timeout(TIMEOUT_MS), // desiste depois de TIMEOUT_MS
  });
  if (resposta.status === 404) return null; // resposta válida: não existe
  if (!resposta.ok) throw new Error(`cliente-service respondeu ${resposta.status}`);
  return resposta.json();
}

export const clienteClient = {
  // Devolve o registro, ou null se ele não existir.
  // Se o cliente-service não responder, o erro é 503: a falha não é de quem chamou.
  async buscarPorId(id) {
    try {
      // GET é idempotente: repetir a consulta não muda nada no outro serviço.
      return await comRetry(() => consultar(id));
    } catch (e) {
      console.error(`⚠️  cliente-service indisponível (${e.name}: ${e.message})`);
      throw erro(503, 'Serviço de clientes indisponível. Tente de novo em instantes.');
    }
  },
};
