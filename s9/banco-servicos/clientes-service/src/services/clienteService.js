import { clienteModel } from '../models/clienteModel.js';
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
    // No monólito havia uma regra aqui: cliente com contas não pode ser removido.
    // As contas agora moram em outro serviço, com outro banco.
    // Este serviço não enxerga mais a tabela de contas. Semana 10.
    const removido = await clienteModel.remover(id);
    if (!removido) throw erro(404, 'Cliente não encontrado');
  },
};