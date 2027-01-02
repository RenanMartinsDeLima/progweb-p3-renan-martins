import { contaService } from '../services/contaService.js';

export const contaController = {
  async listar(req, res) {
    res.json(await contaService.listar(req.query.clienteId)); // GET /contas?clienteId=1
  },

  async buscarPorId(req, res) {
    res.json(await contaService.buscarPorId(Number(req.params.id)));
  },

  async criar(req, res) {
    const nova = await contaService.criar(req.body);
    res.status(201).json(nova);
  },

  async atualizar(req, res) {
    res.json(await contaService.atualizar(Number(req.params.id), req.body));
  },

  async remover(req, res) {
    await contaService.remover(Number(req.params.id));
    res.status(204).end();
  },
};
