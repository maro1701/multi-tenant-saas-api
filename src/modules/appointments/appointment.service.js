import {
  insertAppointment,
  fetchAppointments,
  fetchAppointmentById,
  updateAppointmentStatus,
  removeAppointment
} from './appointment.repo.js';

export const createAppointment = async (tenant_id, user_id, { client_id, scheduled_at, notes }) => {
  return await insertAppointment({ tenant_id, client_id, user_id, scheduled_at, notes });
};

export const getAppointments = async (tenant_id) => {
  return await fetchAppointments(tenant_id);
};

export const getAppointmentById = async (id, tenant_id) => {
  const appointment = await fetchAppointmentById(id, tenant_id);
  if (!appointment) throw new Error('Appointment not found');
  return appointment;
};

export const changeAppointmentStatus = async (id, tenant_id, status) => {
  const appointment = await updateAppointmentStatus(id, tenant_id, status);
  if (!appointment) throw new Error('Appointment not found');
  return appointment;
};

export const deleteAppointment = async (id, tenant_id) => {
  const appointment = await removeAppointment(id, tenant_id);
  if (!appointment) throw new Error('Appointment not found');
  return appointment;
};