import { clienteModel } from '../models/clienteModel.js';
import { contasClient } from '../clients/contasClient.js';
import { erro } from '../utils/erro.js';

export const clienteService = {
  async listar() {
    return clienteModel.listar();
  },

  async buscarPorId(id) {
    const cliente = await clienteModel.buscarPorId(id);
    if (!cliente) throw erro(404, 'Cliente não encontrado');
    return cliente;
  },

  async criar({ nome, cpf, email } = {}) {
    // Regra 1: nome e cpf são obrigatórios
    if (!nome || !cpf) throw erro(400, 'Campos "nome" e "cpf" são obrigatórios');
    // Regra 2: cpf é único
    if (await clienteModel.existeCpf(cpf)) throw erro(409, 'Já existe um cliente com este CPF');
    return clienteModel.inserir({ nome, cpf, email });
  },

  async atualizar(id, dados = {}) {
    const atualizado = await clienteModel.atualizar(id, dados);
    if (!atualizado) throw erro(404, 'Cliente não encontrado');
    return atualizado;
  },

  async remover(id) {
    // Regra que cruza serviços: cliente com contas não pode ser removido.
    // Quem sabe das contas é o contas-service. Este serviço pergunta a ele, por HTTP.
    const contas = await contasClient.listarPorCliente(id);
    if (contas.length > 0) throw erro(409, 'Cliente possui contas e não pode ser removido');
    const removido = await clienteModel.remover(id);
    if (!removido) throw erro(404, 'Cliente não encontrado');
  },
};
