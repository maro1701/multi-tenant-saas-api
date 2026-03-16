import { pool } from '../../config/db.js';

export const insertAppointment = async ({ tenant_id, client_id, user_id, scheduled_at, notes }) => {
  const result = await pool.query(
    `INSERT INTO appointments (tenant_id, client_id, user_id, scheduled_at, notes)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
    [tenant_id, client_id, user_id, scheduled_at, notes]
  );
  return result.rows[0];
};

export const fetchAppointments = async (tenant_id) => {
  const result = await pool.query(
    `SELECT a.*, c.name AS client_name
     FROM appointments a
     LEFT JOIN clients c ON a.client_id = c.id
     WHERE a.tenant_id = $1
     ORDER BY a.scheduled_at ASC`,
    [tenant_id]
  );
  return result.rows;
};

export const fetchAppointmentById = async (id, tenant_id) => {
  const result = await pool.query(
    `SELECT * FROM appointments WHERE id = $1 AND tenant_id = $2`,
    [id, tenant_id]
  );
  return result.rows[0];
};

export const updateAppointmentStatus = async (id, tenant_id, status) => {
  const result = await pool.query(
    `UPDATE appointments SET status = $1
     WHERE id = $2 AND tenant_id = $3
     RETURNING *`,
    [status, id, tenant_id]
  );
  return result.rows[0];
};

export const removeAppointment = async (id, tenant_id) => {
  const result = await pool.query(
    `DELETE FROM appointments WHERE id = $1 AND tenant_id = $2 RETURNING *`,
    [id, tenant_id]
  );
  return result.rows[0];
};