import { pool } from '../../config/db.js';

export const createTenant = async ({ business_name, email }) => {
  const result = await pool.query(
    `INSERT INTO tenants (business_name, email)
     VALUES ($1, $2)
     RETURNING id, business_name, email, plan, created_at`,
    [business_name, email]
  );
  return result.rows[0];
};

export const findTenantByEmail = async (email) => {
  const result = await pool.query(
    `SELECT * FROM tenants WHERE email = $1`,
    [email]
  );
  return result.rows[0];
};

export const getTenantPlan = async (tenant_id) => {
  const result = await pool.query(
    `SELECT plan FROM tenants WHERE id = $1`,
    [tenant_id]
  );
  return result.rows[0];
};

export const updateTenantStripeCustomer = async (tenant_id, stripe_customer_id) => {
  const result = await pool.query(
    `UPDATE tenants SET stripe_customer_id = $1
     WHERE id = $2 RETURNING *`,
    [stripe_customer_id, tenant_id]
  );
  return result.rows[0];
};

export const updateTenantPlan = async (stripe_customer_id, plan) => {
  const result = await pool.query(
    `UPDATE tenants SET plan = $1
     WHERE stripe_customer_id = $2 RETURNING *`,
    [plan, stripe_customer_id]
  );
  return result.rows[0];
};