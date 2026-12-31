import { ingressoService } from '../services/ingressoService.js';

export const ingressoController = {
  async listar(req, res) {
    res.json(await ingressoService.listar());
  },

  async buscarPorId(req, res) {
    res.json(await ingressoService.buscarPorId(Number(req.params.id) || 0));
  },

  async criar(req, res) {
    res.status(201).json(await ingressoService.criar(req.body));
  },

  async atualizar(req, res) {
    res.json(await ingressoService.atualizar(Number(req.params.id) || 0, req.body));
  },

  async remover(req, res) {
    await ingressoService.remover(Number(req.params.id) || 0);
    res.status(204).end();
  },
};
