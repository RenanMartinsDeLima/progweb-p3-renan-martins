import { salaModel } from '../models/salaModel.js';
import { erro } from '../utils/erro.js';
import { inteiroPositivo } from '../utils/validar.js';

async function validar({ numero, capacidade }, id) {
  const dados = {
    numero: inteiroPositivo(numero, 'numero'),
    capacidade: inteiroPositivo(capacidade, 'capacidade'),
  };
  const outra = await salaModel.buscarPorNumero(dados.numero);
  if (outra && outra.id !== id) throw erro(409, 'Já existe uma sala com este número');
  return dados;
}

export const salaService = {
  async listar() {
    return salaModel.listar();
  },

  async buscarPorId(id) {
    const registro = await salaModel.buscarPorId(id);
    if (!registro) throw erro(404, 'Sala não encontrada');
    return registro;
  },

  async criar(dados = {}) {
    return salaModel.inserir(await validar(dados));
  },

  async atualizar(id, dados = {}) {
    const atual = await this.buscarPorId(id); // 404 se não existir
    return salaModel.atualizar(id, await validar({ ...atual, ...dados }, id));
  },

  async remover(id) {
    if (!(await salaModel.remover(id))) throw erro(404, 'Sala não encontrada');
  },
};
