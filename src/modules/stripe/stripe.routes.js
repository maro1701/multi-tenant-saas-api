import { Router } from 'express';
import { checkout, webhook, success, cancel } from './stripe.controller.js';
import { authMiddleware } from '../../middleware/auth.js';

const router = Router();

// Webhook needs raw body — must come before express.json() processes it
router.post('/webhook', webhook);

router.post('/checkout', authMiddleware, checkout);
router.get('/success', success);
router.get('/cancel', cancel);

export default router;