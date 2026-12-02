// Stripe Payment Links — create in dashboard.stripe.com → Payment Links,
// then paste the URLs here. Success URL: https://stillwaters.stickaroundlife.shop/

export const STRIPE_LINKS = {
  supporter: 'https://buy.stripe.com/5kQaEYbfa3iw7136mS6AM04',
  supporterAnnual: 'https://buy.stripe.com/3cI4gA0Aw2es99b5iO6AM05',
  pass: 'https://buy.stripe.com/5kQfZigzu5qE0CF26C6AM09',
  passAnnual: 'https://buy.stripe.com/00waEYdnicT64SV7qW6AM0a',
} as const

export const paymentsReady = !Object.values(STRIPE_LINKS).some((u) =>
  u.includes('REPLACE_'),
)
