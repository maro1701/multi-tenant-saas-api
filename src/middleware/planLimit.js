import { getTenantPlan } from '../modules/tenants/tenant.repo.js';
import { pool } from '../config/db.js';

const resourceTables = {
  clients: 'clients',
  appointments: 'appointments',
  invoices: 'invoices'
};

export const planLimit = (resource, freeLimit) => async (req, res, next) => {
  try {
    const { tenant_id } = req.user;
    const tenant = await getTenantPlan(tenant_id);

    if (tenant.plan === 'free') {
      const result = await pool.query(
        `SELECT COUNT(*) FROM ${resourceTables[resource]} WHERE tenant_id = $1`,
        [tenant_id]
      );
      const count = parseInt(result.rows[0].count);
      if (count >= freeLimit) {
        return res.status(403).json({ error: 'Free plan limit reached. Upgrade to Pro.' });
      }
    }
    next();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};