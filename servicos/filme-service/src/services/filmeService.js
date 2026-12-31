import { filmeModel } from '../models/filmeModel.js';
import { erro } from '../utils/erro.js';
import { texto, inteiroPositivo } from '../utils/validar.js';

const CLASSIFICACOES = ['L', '10', '12', '14', '16', '18'];

async function validar({ titulo, duracaoMinutos, classificacaoIndicativa }) {
  const dados = {
    titulo: texto(titulo, 'titulo'),
    duracaoMinutos: inteiroPositivo(duracaoMinutos, 'duracaoMinutos'),
    classificacaoIndicativa: String(classificacaoIndicativa ?? '').toUpperCase(),
  };
  if (!CLASSIFICACOES.includes(dados.classificacaoIndicativa)) {
    throw erro(400, `"classificacaoIndicativa" deve ser um de: ${CLASSIFICACOES.join(', ')}`);
  }
  return dados;
}

export const filmeService = {
  async listar() {
    return filmeModel.listar();
  },

  async buscarPorId(id) {
    const registro = await filmeModel.buscarPorId(id);
    if (!registro) throw erro(404, 'Filme não encontrado');
    return registro;
  },

  async criar(dados = {}) {
    return filmeModel.inserir(await validar(dados));
  },

  async atualizar(id, dados = {}) {
    const atual = await this.buscarPorId(id); // 404 se não existir
    return filmeModel.atualizar(id, await validar({ ...atual, ...dados }, id));
  },

  async remover(id) {
    if (!(await filmeModel.remover(id))) throw erro(404, 'Filme não encontrado');
  },
};
