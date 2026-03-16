import { Router } from 'express';
import {
  addInvoice,
  listInvoices,
  getInvoice,
  updateStatus,
  removeInvoice
} from './invoice.controller.js';
import { authMiddleware } from '../../middleware/auth.js';
import { planLimit } from '../../middleware/planLimit.js';

const router = Router();

router.post('/', authMiddleware, planLimit('invoices', 10), addInvoice);
router.get('/', authMiddleware, listInvoices);
router.get('/:id', authMiddleware, getInvoice);
router.patch('/:id/status', authMiddleware, updateStatus);
router.delete('/:id', authMiddleware, removeInvoice);

export default router;