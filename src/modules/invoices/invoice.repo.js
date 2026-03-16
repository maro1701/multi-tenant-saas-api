import { pool } from '../../config/db.js';

export const insertInvoice = async ({ tenant_id, client_id, amount, due_date }) => {
  const result = await pool.query(
    `INSERT INTO invoices (tenant_id, client_id, amount, due_date)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [tenant_id, client_id, amount, due_date]
  );
  return result.rows[0];
};

export const fetchInvoices = async (tenant_id) => {
  const result = await pool.query(
    `SELECT i.*, c.name AS client_name
     FROM invoices i
     LEFT JOIN clients c ON i.client_id = c.id
     WHERE i.tenant_id = $1
     ORDER BY i.created_at DESC`,
    [tenant_id]
  );
  return result.rows;
};

export const fetchInvoiceById = async (id, tenant_id) => {
  const result = await pool.query(
    `SELECT * FROM invoices WHERE id = $1 AND tenant_id = $2`,
    [id, tenant_id]
  );
  return result.rows[0];
};

export const updateInvoiceStatus = async (id, tenant_id, status) => {
  const result = await pool.query(
    `UPDATE invoices SET status = $1
     WHERE id = $2 AND tenant_id = $3
     RETURNING *`,
    [status, id, tenant_id]
  );
  return result.rows[0];
};

export const removeInvoice = async (id, tenant_id) => {
  const result = await pool.query(
    `DELETE FROM invoices WHERE id = $1 AND tenant_id = $2 RETURNING *`,
    [id, tenant_id]
  );
  return result.rows[0];
};