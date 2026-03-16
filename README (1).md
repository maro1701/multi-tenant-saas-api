# Multi-Tenant SaaS API

A production-ready multi-tenant SaaS backend built with Node.js, Express, and PostgreSQL. Multiple businesses can sign up, manage clients, appointments, and invoices — all with full data isolation per tenant, subscription billing via Stripe, and role-based access control.

**Live:** https://multi-tenant-saas-api-2.onrender.com

---

## Tech Stack

- **Runtime:** Node.js (ES Modules)
- **Framework:** Express.js
- **Database:** PostgreSQL (Neon)
- **Auth:** JWT (tenant + user scoped)
- **Billing:** Stripe (subscriptions + webhooks)
- **Architecture:** Layered (routes → controllers → services → repository → DB)

---

## Features

- **Multi-tenancy** — every business gets fully isolated data via `tenant_id` scoping on every query
- **JWT Auth** — tokens carry `user_id`, `tenant_id`, and `role`; middleware enforces scoping automatically
- **Plan Limits** — free tier capped at 5 clients, 10 appointments, 10 invoices; middleware enforces limits before any write
- **Stripe Billing** — checkout sessions, subscription lifecycle webhooks, automatic plan upgrades/downgrades
- **Role-Based Access** — admin and staff roles per tenant

---

## Architecture

```
src/
├── config/
│   ├── db.js              # PostgreSQL connection pool
│   └── stripe.js          # Stripe client
├── middleware/
│   ├── auth.js            # JWT verification, injects req.user
│   └── planLimit.js       # Free tier enforcement
├── modules/
│   ├── tenants/           # Business registration
│   ├── auth/              # Login
│   ├── clients/           # Client management
│   ├── appointments/      # Appointment booking
│   ├── invoices/          # Invoice management
│   └── stripe/            # Checkout + webhook handler
└── app.js
```

---

## API Endpoints

### Tenants
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/tenants/register` | Register a new business |

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | Login and receive JWT |

### Clients `🔒 Auth required`
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/clients` | Add client (free: max 5) |
| GET | `/api/clients` | List all clients |
| GET | `/api/clients/:id` | Get client by ID |
| DELETE | `/api/clients/:id` | Delete client |

### Appointments `🔒 Auth required`
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/appointments` | Book appointment (free: max 10) |
| GET | `/api/appointments` | List all appointments |
| GET | `/api/appointments/:id` | Get appointment by ID |
| PATCH | `/api/appointments/:id/status` | Update status |
| DELETE | `/api/appointments/:id` | Cancel appointment |

### Invoices `🔒 Auth required`
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/invoices` | Create invoice (free: max 10) |
| GET | `/api/invoices` | List all invoices |
| GET | `/api/invoices/:id` | Get invoice by ID |
| PATCH | `/api/invoices/:id/status` | Mark paid/unpaid |
| DELETE | `/api/invoices/:id` | Delete invoice |

### Stripe
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/stripe/checkout` | Create checkout session |
| POST | `/api/stripe/webhook` | Handle Stripe events |
| GET | `/api/stripe/success` | Post-payment success |
| GET | `/api/stripe/cancel` | Payment cancelled |

---

## How Tenant Isolation Works

Every database table has a `tenant_id` column. The JWT middleware extracts `tenant_id` from the token and attaches it to `req.user`. Every query scopes by that `tenant_id` — never from `req.body`. Tenant A can never read or write Tenant B's data.

```js
// tenant_id always comes from the token, never the request body
const { tenant_id } = req.user;
const clients = await fetchClients(tenant_id);
```

---

## Subscription Plans

| Feature | Free | Pro ($15/mo) |
|---------|------|--------------|
| Clients | 5 | Unlimited |
| Appointments | 10 | Unlimited |
| Invoices | 10 | Unlimited |

Plan upgrades happen automatically via Stripe webhooks. When `customer.subscription.created` fires with status `active`, the tenant's plan updates to `pro` instantly.

---

## Local Setup

```bash
git clone https://github.com/maro1701/multi-tenant-saas-api
cd multi-tenant-saas-api
npm install
```

Create `.env`:
```
DATABASE_URL=your_postgres_url
JWT_SECRET=your_secret
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
STRIPE_PRO_PRICE_ID=price_...
PORT=3000
```

Run schema:
```bash
psql $DATABASE_URL -f schema.sql
```

Start server:
```bash
npm run dev
```

Test webhooks locally:
```bash
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

---

## Database Schema

Five tables: `tenants`, `users`, `clients`, `appointments`, `invoices` — all linked by `tenant_id` with `ON DELETE CASCADE`.

See `schema.sql` for full definitions.

---

Built by [Maro](https://github.com/maro1701)
