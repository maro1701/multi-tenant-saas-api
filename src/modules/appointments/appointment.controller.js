import {
  createAppointment,
  getAppointments,
  getAppointmentById,
  changeAppointmentStatus,
  deleteAppointment
} from './appointment.service.js';

export const bookAppointment = async (req, res) => {
  try {
    const { tenant_id, user_id } = req.user;
    const appointment = await createAppointment(tenant_id, user_id, req.body);
    res.status(201).json({ appointment });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const listAppointments = async (req, res) => {
  try {
    const { tenant_id } = req.user;
    const appointments = await getAppointments(tenant_id);
    res.status(200).json({ appointments });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getAppointment = async (req, res) => {
  try {
    const { tenant_id } = req.user;
    const appointment = await getAppointmentById(req.params.id, tenant_id);
    res.status(200).json({ appointment });
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
};

export const updateStatus = async (req, res) => {
  try {
    const { tenant_id } = req.user;
    const { status } = req.body;
    const appointment = await changeAppointmentStatus(req.params.id, tenant_id, status);
    res.status(200).json({ appointment });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const cancelAppointment = async (req, res) => {
  try {
    const { tenant_id } = req.user;
    const appointment = await deleteAppointment(req.params.id, tenant_id);
    res.status(200).json({ message: 'Appointment cancelled', appointment });
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
};