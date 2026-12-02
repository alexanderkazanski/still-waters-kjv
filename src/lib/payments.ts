// Stripe Payment Links — create in dashboard.stripe.com → Payment Links,
// then paste the URLs here. Success URL: https://stillwaters.stickaroundlife.shop/

export const STRIPE_LINKS = {
  supporter: 'https://buy.stripe.com/REPLACE_STILLWATERS_SUPPORTER',
  supporterAnnual: 'https://buy.stripe.com/REPLACE_STILLWATERS_SUPPORTER_ANNUAL',
  pass: 'https://buy.stripe.com/REPLACE_PASS_MONTHLY',
  passAnnual: 'https://buy.stripe.com/REPLACE_PASS_ANNUAL',
} as const

export const paymentsReady = !Object.values(STRIPE_LINKS).some((u) =>
  u.includes('REPLACE_'),
)
