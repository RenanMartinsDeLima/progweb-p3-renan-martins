import { clienteService } from '../services/clienteService.js';

// O service agora devolve Promise. Cada função vira async e espera com await.
// No Express 5, se a Promise for rejeitada, o erro vai sozinho para o errorHandler.
export const clienteController = {
  async listar(req, res) {
    res.json(await clienteService.listar());
  },

  async buscarPorId(req, res) {
    res.json(await clienteService.buscarPorId(Number(req.params.id)));
  },

  async criar(req, res) {
    const novo = await clienteService.criar(req.body);
    res.status(201).json(novo);
  },

  async atualizar(req, res) {
    res.json(await clienteService.atualizar(Number(req.params.id), req.body));
  },

  async remover(req, res) {
    await clienteService.remover(Number(req.params.id));
    res.status(204).end();
  },
};
