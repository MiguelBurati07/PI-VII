import { Router } from 'express';
import { usuarioController } from '../controllers/usuario.controller.js';

const router = Router();

router.post('/', usuarioController.cadastrarUsario);

router.get('/', usuarioController.listarTodosUsuarios);

export default router;