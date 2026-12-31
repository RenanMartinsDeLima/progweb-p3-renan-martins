import { clienteModel } from '../models/clienteModel.js';
import { erro } from '../utils/erro.js';
import { texto } from '../utils/validar.js';

async function validar({ nome, email }, id) {
  const dados = { nome: texto(nome, 'nome'), email: texto(email, 'email').toLowerCase() };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(dados.email)) throw erro(400, 'E-mail inválido');
  const outro = await clienteModel.buscarPorEmail(dados.email);
  if (outro && outro.id !== id) throw erro(409, 'Já existe um cliente com este e-mail');
  return dados;
}

export const clienteService = {
  async listar() {
    return clienteModel.listar();
  },

  async buscarPorId(id) {
    const registro = await clienteModel.buscarPorId(id);
    if (!registro) throw erro(404, 'Cliente não encontrado');
    return registro;
  },

  async criar(dados = {}) {
    return clienteModel.inserir(await validar(dados));
  },

  async atualizar(id, dados = {}) {
    const atual = await this.buscarPorId(id); // 404 se não existir
    return clienteModel.atualizar(id, await validar({ ...atual, ...dados }, id));
  },

  async remover(id) {
    // "Cliente com ingressos não pode ser removido": os ingressos moram no
    // ingresso-service. Será conferido por HTTP (Semana 10).
    if (!(await clienteModel.remover(id))) throw erro(404, 'Cliente não encontrado');
  },
};
