import { Router } from 'express';
import { createClient, listClients, getClient, removeClient } from './client.controller.js';
import { authMiddleware } from '../../middleware/auth.js';
import { planLimit } from '../../middleware/planLimit.js';

const router = Router();

router.post('/', authMiddleware, planLimit('clients', 5), createClient);
router.get('/', authMiddleware, listClients);
router.get('/:id', authMiddleware, getClient);
router.delete('/:id', authMiddleware, removeClient);

export default router;