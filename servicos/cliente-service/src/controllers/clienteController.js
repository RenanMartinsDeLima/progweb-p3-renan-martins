import { clienteService } from '../services/clienteService.js';

export const clienteController = {
  async listar(req, res) {
    res.json(await clienteService.listar());
  },

  async buscarPorId(req, res) {
    res.json(await clienteService.buscarPorId(Number(req.params.id) || 0));
  },

  async criar(req, res) {
    res.status(201).json(await clienteService.criar(req.body));
  },

  async atualizar(req, res) {
    res.json(await clienteService.atualizar(Number(req.params.id) || 0, req.body));
  },

  async remover(req, res) {
    await clienteService.remover(Number(req.params.id) || 0);
    res.status(204).end();
  },
};
