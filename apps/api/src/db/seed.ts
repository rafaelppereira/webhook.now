import { db } from "@/db";
import { faker } from "@faker-js/faker";
import { webhooks } from "@/db/schema";

const STRIPE_EVENTS = [
  "payment_intent.succeeded",
  "payment_intent.payment_failed",
  "invoice.created",
  "invoice.finalized",
  "invoice.payment_succeeded",
  "invoice.payment_failed",
  "customer.created",
  "customer.subscription.created",
  "customer.subscription.updated",
  "customer.subscription.deleted",
  "charge.succeeded",
  "charge.failed",
  "charge.refunded",
  "payout.paid",
  "payout.failed",
  "checkout.session.completed",
  "checkout.session.expired",
  "setup_intent.succeeded",
  "setup_intent.failed",
  "payment_method.attached",
  "payment_method.detached",
  "price.created",
  "product.created",
  "product.updated",
  "refund.created",
  "balance.available",
];

async function seed() {
  const webhooksData = Array.from({ length: 50 }).map(() => {
    const event = faker.helpers.arrayElement(STRIPE_EVENTS);
    const payload = {
      id: `evt_${faker.string.alphanumeric(14)}`,
      object: "event",
      api_version: "2024-08-01",
      created: Math.floor(Date.now() / 1000),
      type: event,
      data: {
        object: {
          id: `pi_${faker.string.alphanumeric(12)}`,
          object: event.startsWith("invoice")
            ? "invoice"
            : event.startsWith("payment_intent")
            ? "payment_intent"
            : event.startsWith("charge")
            ? "charge"
            : "object",
          amount: faker.number.int({ min: 1000, max: 50000 }),
          currency: faker.helpers.arrayElement(["usd", "eur", "brl"]),
          customer: `cus_${faker.string.alphanumeric(12)}`,
          status: faker.helpers.arrayElement(["succeeded", "failed", "pending"]),
        },
      },
      livemode: false,
      pending_webhooks: 1,
      request: { id: `req_${faker.string.alphanumeric(12)}`, idempotency_key: null },
    };

    return {
      method: "POST",
      pathname: `/webhooks/stripe`,
      ip: faker.internet.ip(),
      statusCode: 200,
      contentType: "application/json",
      contentLength: JSON.stringify(payload).length,
      queryParams: {},
      headers: {
        "user-agent": faker.internet.userAgent(),
        "stripe-signature": faker.string.alphanumeric(64),
        "content-type": "application/json",
      },
      body: JSON.stringify(payload, null, 2),
      createdAt: new Date(),
    };
  });

  await db.insert(webhooks).values(webhooksData);

  console.log(`✅ Seeded ${webhooksData.length} Stripe-like webhook events!`);
}

seed()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("❌ Error seeding webhooks:", err);
    process.exit(1);
  });
