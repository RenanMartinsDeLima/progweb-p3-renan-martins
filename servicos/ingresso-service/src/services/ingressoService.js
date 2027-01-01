import { ingressoModel } from '../models/ingressoModel.js';
import { clienteClient } from '../clients/clienteClient.js';
import { salaClient } from '../clients/salaClient.js';
import { erro } from '../utils/erro.js';
import { inteiroPositivo } from '../utils/validar.js';

async function validar({ salaId, clienteId, assento }, id) {
  const dados = {
    salaId: inteiroPositivo(salaId, 'salaId'),
    clienteId: inteiroPositivo(clienteId, 'clienteId'),
    assento: inteiroPositivo(assento, 'assento'),
  };
  // Regras que cruzam serviços: quem sabe são os outros. Perguntamos por HTTP.
  const cliente = await clienteClient.buscarPorId(dados.clienteId);
  if (!cliente) throw erro(422, 'Cliente informado não existe');
  const sala = await salaClient.buscarPorId(dados.salaId);
  if (!sala) throw erro(422, 'Sala informada não existe');
  if (dados.assento > sala.capacidade) {
    throw erro(422, `Assento inválido: a sala tem ${sala.capacidade} lugares`);
  }
  const outro = await ingressoModel.buscarPorAssento(dados.salaId, dados.assento);
  if (outro && outro.id !== id) throw erro(409, 'Assento já ocupado nesta sala');
  return dados;
}

export const ingressoService = {
  async listar() {
    return ingressoModel.listar();
  },

  async buscarPorId(id) {
    const registro = await ingressoModel.buscarPorId(id);
    if (!registro) throw erro(404, 'Ingresso não encontrado');
    return registro;
  },

  async criar(dados = {}) {
    return ingressoModel.inserir(await validar(dados));
  },

  async atualizar(id, dados = {}) {
    const atual = await this.buscarPorId(id); // 404 se não existir
    return ingressoModel.atualizar(id, await validar({ ...atual, ...dados }, id));
  },

  async remover(id) {
    if (!(await ingressoModel.remover(id))) throw erro(404, 'Ingresso não encontrado');
  },
};
