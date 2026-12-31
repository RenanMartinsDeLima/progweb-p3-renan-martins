import { Router } from 'express';
import { salaController } from '../controllers/salaController.js';

const router = Router();

router.get('/', salaController.listar);
router.get('/:id', salaController.buscarPorId);
router.post('/', salaController.criar);
router.put('/:id', salaController.atualizar);
router.delete('/:id', salaController.remover);

export default router;
