import { pool } from '../../config/db.js';

export const insertClient = async ({ tenant_id, name, email, phone }) => {
  const result = await pool.query(
    `INSERT INTO clients (tenant_id, name, email, phone)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [tenant_id, name, email, phone]
  );
  return result.rows[0];
};

export const fetchClients = async (tenant_id) => {
  const result = await pool.query(
    `SELECT * FROM clients WHERE tenant_id = $1 ORDER BY created_at DESC`,
    [tenant_id]
  );
  return result.rows;
};

export const fetchClientById = async (id, tenant_id) => {
  const result = await pool.query(
    `SELECT * FROM clients WHERE id = $1 AND tenant_id = $2`,
    [id, tenant_id]
  );
  return result.rows[0];
};

export const removeClient = async (id, tenant_id) => {
  const result = await pool.query(
    `DELETE FROM clients WHERE id = $1 AND tenant_id = $2 RETURNING *`,
    [id, tenant_id]
  );
  return result.rows[0];
};