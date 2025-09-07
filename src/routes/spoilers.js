import express from 'express';
import { atualizar, buscaPorUm, buscaTodos, criar, excluir } from '../controller/spoiler.js';


const router = express.Router();

router.get('/spoilers/:id', buscaPorUm);

router.get('/spoilers', buscaTodos);

router.post('/spoilers', criar);

router.put('/spoilers/:id', atualizar);

router.delete('/spoilers/:id', excluir);

export default router;