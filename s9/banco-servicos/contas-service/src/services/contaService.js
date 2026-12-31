import { contaModel } from '../models/contaModel.js';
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
    // No monólito havia uma regra aqui: o cliente precisa existir.
    // Os clientes agora moram em outro serviço, com outro banco.
    // Este serviço não enxerga mais a tabela de clientes. Semana 10.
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