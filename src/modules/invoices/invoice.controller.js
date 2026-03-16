import {
  createInvoice,
  getInvoices,
  getInvoiceById,
  changeInvoiceStatus,
  deleteInvoice
} from './invoice.service.js';

export const addInvoice = async (req, res) => {
  try {
    const { tenant_id } = req.user;
    const invoice = await createInvoice(tenant_id, req.body);
    res.status(201).json({ invoice });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const listInvoices = async (req, res) => {
  try {
    const { tenant_id } = req.user;
    const invoices = await getInvoices(tenant_id);
    res.status(200).json({ invoices });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getInvoice = async (req, res) => {
  try {
    const { tenant_id } = req.user;
    const invoice = await getInvoiceById(req.params.id, tenant_id);
    res.status(200).json({ invoice });
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
};

export const updateStatus = async (req, res) => {
  try {
    const { tenant_id } = req.user;
    const { status } = req.body;
    const invoice = await changeInvoiceStatus(req.params.id, tenant_id, status);
    res.status(200).json({ invoice });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const removeInvoice = async (req, res) => {
  try {
    const { tenant_id } = req.user;
    const invoice = await deleteInvoice(req.params.id, tenant_id);
    res.status(200).json({ message: 'Invoice deleted', invoice });
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
};