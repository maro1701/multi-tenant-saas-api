import { createCheckoutSession, handleWebhook } from './stripe.service.js';

export const checkout = async (req, res) => {
  try {
    const { tenant_id, email } = req.user;

    // We need the email — fetch it from token or pass it
    // For now grab from req.body if not in token
    const tenantEmail = req.body.email || email;
    const result = await createCheckoutSession(tenant_id, tenantEmail);
    res.status(200).json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const webhook = async (req, res) => {
  try {
    const sig = req.headers['stripe-signature'];
    await handleWebhook(req.body, sig);
    res.status(200).json({ received: true });
  } catch (error) {
    console.error('Webhook error:', error.message);
    res.status(400).json({ error: error.message });
  }
};

export const success = (req, res) => {
  res.status(200).json({ message: 'Payment successful. Plan upgraded to Pro.' });
};

export const cancel = (req, res) => {
  res.status(200).json({ message: 'Payment cancelled.' });
};