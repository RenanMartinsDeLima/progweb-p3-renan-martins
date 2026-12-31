import { salaService } from '../services/salaService.js';

export const salaController = {
  async listar(req, res) {
    res.json(await salaService.listar());
  },

  async buscarPorId(req, res) {
    res.json(await salaService.buscarPorId(Number(req.params.id) || 0));
  },

  async criar(req, res) {
    res.status(201).json(await salaService.criar(req.body));
  },

  async atualizar(req, res) {
    res.json(await salaService.atualizar(Number(req.params.id) || 0, req.body));
  },

  async remover(req, res) {
    await salaService.remover(Number(req.params.id) || 0);
    res.status(204).end();
  },
};
