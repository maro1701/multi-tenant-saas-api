import {
  insertInvoice,
  fetchInvoices,
  fetchInvoiceById,
  updateInvoiceStatus,
  removeInvoice
} from './invoice.repo.js';

export const createInvoice = async (tenant_id, { client_id, amount, due_date }) => {
  return await insertInvoice({ tenant_id, client_id, amount, due_date });
};

export const getInvoices = async (tenant_id) => {
  return await fetchInvoices(tenant_id);
};

export const getInvoiceById = async (id, tenant_id) => {
  const invoice = await fetchInvoiceById(id, tenant_id);
  if (!invoice) throw new Error('Invoice not found');
  return invoice;
};

export const changeInvoiceStatus = async (id, tenant_id, status) => {
  const invoice = await updateInvoiceStatus(id, tenant_id, status);
  if (!invoice) throw new Error('Invoice not found');
  return invoice;
};

export const deleteInvoice = async (id, tenant_id) => {
  const invoice = await removeInvoice(id, tenant_id);
  if (!invoice) throw new Error('Invoice not found');
  return invoice;
};