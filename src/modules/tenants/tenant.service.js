import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { createTenant, findTenantByEmail } from './tenant.repo.js';
import { createUser } from '../auth/auth.repo.js';

export const registerTenant = async ({ business_name, email, password }) => {
  const existing = await findTenantByEmail(email);
  if (existing) throw new Error('Email already registered');

  const tenant = await createTenant({ business_name, email });

  const password_hash = await bcrypt.hash(password, 10);
  const user = await createUser({
    tenant_id: tenant.id,
    email,
    password_hash,
    role: 'admin'
  });

  const token = jwt.sign(
    { user_id: user.id, tenant_id: tenant.id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );

  return { token, tenant };
};