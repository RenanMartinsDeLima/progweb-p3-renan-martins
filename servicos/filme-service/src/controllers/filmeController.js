import { filmeService } from '../services/filmeService.js';

export const filmeController = {
  async listar(req, res) {
    res.json(await filmeService.listar());
  },

  async buscarPorId(req, res) {
    res.json(await filmeService.buscarPorId(Number(req.params.id) || 0));
  },

  async criar(req, res) {
    res.status(201).json(await filmeService.criar(req.body));
  },

  async atualizar(req, res) {
    res.json(await filmeService.atualizar(Number(req.params.id) || 0, req.body));
  },

  async remover(req, res) {
    await filmeService.remover(Number(req.params.id) || 0);
    res.status(204).end();
  },
};
