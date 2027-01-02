import { contaModel } from '../models/contaModel.js';
import { clientesClient } from '../clients/clientesClient.js';
import { erro } from '../utils/erro.js';

const TIPOS = ['corrente', 'poupanca'];

export const contaService = {
  async listar(clienteId) {
    if (clienteId) return contaModel.listarPorCliente(Number(clienteId));
    return contaModel.listar();
  },

  async buscarPorId(id) {
    const conta = await contaModel.buscarPorId(id);
    if (!conta) throw erro(404, 'Conta não encontrada');
    return conta;
  },

  async criar({ tipo, saldo, clienteId } = {}) {
    if (!tipo || saldo === undefined || !clienteId) {
      throw erro(400, 'Campos "tipo", "saldo" e "clienteId" são obrigatórios');
    }
    if (!TIPOS.includes(tipo)) throw erro(400, `Tipo deve ser um de: ${TIPOS.join(', ')}`);
    // Regra que cruza serviços: o cliente precisa existir.
    // Quem sabe disso é o clientes-service. Este serviço pergunta a ele, por HTTP.
    const cliente = await clientesClient.buscarPorId(clienteId);
    //if (!cliente) throw erro(422, 'Cliente informado não existe');
    return contaModel.inserir({ tipo, saldo, clienteId });
  },

  async atualizar(id, dados = {}) {
    const atualizada = await contaModel.atualizar(id, dados);
    if (!atualizada) throw erro(404, 'Conta não encontrada');
    return atualizada;
  },

  async remover(id) {
    const removida = await contaModel.remover(id);
    if (!removida) throw erro(404, 'Conta não encontrada');
  },
};
