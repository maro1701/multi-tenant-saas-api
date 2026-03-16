import express from 'express';
import tenantRoutes from './modules/tenants/tenant.routes.js';
import authRoutes from './modules/auth/auth.routes.js';
import clientRoutes from './modules/clients/client.routes.js';
import appointmentRoutes from './modules/appointments/appointment.routes.js';
import invoiceRoutes from './modules/invoices/invoice.routes.js';
import stripeRoutes from './modules/stripe/stripe.routes.js';
const app = express();

app.use('/api/stripe/webhook', express.raw({ type: '*/*' }));

app.use(express.json());

app.use('/api/tenants',tenantRoutes);

app.use('/api/auth',authRoutes);

app.use('/api/clients',clientRoutes);

app.use('/api/appointments',appointmentRoutes);

app.use('/api/invoices',invoiceRoutes);

app.use('/api/stripe',stripeRoutes);

export default app;