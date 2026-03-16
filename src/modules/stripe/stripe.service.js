import { stripe } from '../../config/stripe.js';
import {
  findTenantByEmail,
  updateTenantStripeCustomer,
  updateTenantPlan
} from '../tenants/tenant.repo.js';

export const createCheckoutSession = async (tenant_id, email) => {
  // Create a Stripe customer if not exists
  let tenant = await findTenantByEmail(email);

  let customer_id = tenant.stripe_customer_id;

  if (!customer_id) {
    const customer = await stripe.customers.create({
      email,
      metadata: { tenant_id }
    });
    customer_id = customer.id;
    await updateTenantStripeCustomer(tenant_id, customer_id);
  }

  // Create checkout session
  const session = await stripe.checkout.sessions.create({
    customer: customer_id,
    payment_method_types: ['card'],
    line_items: [
      {
        price: process.env.STRIPE_PRO_PRICE_ID,
        quantity: 1
      }
    ],
    mode: 'subscription',
    success_url: 'http://localhost:3000/api/stripe/success',
    cancel_url: 'http://localhost:3000/api/stripe/cancel'
  });

  return { url: session.url };
};

export const handleWebhook = async (payload, sig) => {
  const event = stripe.webhooks.constructEvent(
    payload,
    sig,
    process.env.STRIPE_WEBHOOK_SECRET
  );

  switch (event.type) {
    case 'customer.subscription.created':
    case 'customer.subscription.updated': {
      const subscription = event.data.object;
      const customer_id = subscription.customer;
      const status = subscription.status;

         console.log('Webhook received:',event.type);
         console.log('Customer ID:',customer_id);
         console.log('Status:',status);

      if (status === 'active') {
        await updateTenantPlan(customer_id, 'pro');
        console.log(`Tenant upgraded to pro: ${customer_id}`);
      }
      break;
    }

    case 'customer.subscription.deleted': {
      const subscription = event.data.object;
      await updateTenantPlan(subscription.customer, 'free');
      console.log(`Tenant downgraded to free: ${subscription.customer}`);
      break;
    }
  }
};