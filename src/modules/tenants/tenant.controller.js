import { registerTenant } from './tenant.service.js';

export const register = async (req, res) => {
  try {
    const { business_name, email, password } = req.body;
    const result = await registerTenant({ business_name, email, password });
    res.status(201).json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};