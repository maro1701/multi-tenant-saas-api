import { Router } from 'express';
import {
  bookAppointment,
  listAppointments,
  getAppointment,
  updateStatus,
  cancelAppointment
} from './appointment.controller.js';
import { authMiddleware } from '../../middleware/auth.js';
import { planLimit } from '../../middleware/planLimit.js';

const router = Router();

router.post('/', authMiddleware, planLimit('appointments', 10), bookAppointment);
router.get('/', authMiddleware, listAppointments);
router.get('/:id', authMiddleware, getAppointment);
router.patch('/:id/status', authMiddleware, updateStatus);
router.delete('/:id', authMiddleware, cancelAppointment);

export default router;