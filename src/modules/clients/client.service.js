import { insertClient, fetchClients, fetchClientById, removeClient } from './client.repo.js';

export const addClient = async (tenant_id, { name, email, phone }) => {
  return await insertClient({ tenant_id, name, email, phone });
};

export const getClients = async (tenant_id) => {
  return await fetchClients(tenant_id);
};

export const getClientById = async (id, tenant_id) => {
  const client = await fetchClientById(id, tenant_id);
  if (!client) throw new Error('Client not found');
  return client;
};

export const deleteClient = async (id, tenant_id) => {
  const client = await removeClient(id, tenant_id);
  if (!client) throw new Error('Client not found');
  return client;
};