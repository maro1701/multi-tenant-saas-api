import { addClient, getClients, getClientById, deleteClient } from './client.service.js';

export const createClient = async (req, res) => {
  try {
    const { tenant_id } = req.user;
    const client = await addClient(tenant_id, req.body);
    res.status(201).json({ client });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const listClients = async (req, res) => {
  try {
    const { tenant_id } = req.user;
    const clients = await getClients(tenant_id);
    res.status(200).json({ clients });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getClient = async (req, res) => {
  try {
    const { tenant_id } = req.user;
    const client = await getClientById(req.params.id, tenant_id);
    res.status(200).json({ client });
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
};

export const removeClient = async (req, res) => {
  try {
    const { tenant_id } = req.user;
    const client = await deleteClient(req.params.id, tenant_id);
    res.status(200).json({ message: 'Client deleted', client });
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
};