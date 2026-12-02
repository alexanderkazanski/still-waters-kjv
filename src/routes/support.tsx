import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, Heart, Sparkles, ShieldCheck, Waves } from "lucide-react";
import { STRIPE_LINKS, paymentsReady } from "@/lib/payments";

export const Route = createFileRoute("/support")({
  head: () => ({
    meta: [
      { title: "Support Still Waters — keep the verses flowing" },
      {
        name: "description",
        content:
          "Still Waters is free and ad-free. Become a supporter for $1.99/mo and keep a quiet KJV verse app alive.",
      },
    ],
  }),
  component: SupportPage,
});

const FAQ = [
  {
    q: "What does my support do?",
    a: "Still Waters is free and ad-free — every verse, every category, the daily reminder. Supporters keep the lights on and fund new verse packs and features.",
  },
  {
    q: "Is anything locked?",
    a: "No. Every verse in the app is free. Supporting is a way to keep it that way — and you get first access to new collections and the gratitude of a very quiet developer.",
  },
  {
    q: "What is the Life Pass?",
    a: "One subscription that unlocks Pro in every Stick Around Life app — Drift (sleep sounds), Stillpoint (breathing), Attention Gate (mindful pings), Still Waters, and everything that ships next.",
  },
];

function SupportPage() {
  return (
    <main className="min-h-dvh bg-background text-foreground">
      <header className="mx-auto flex max-w-2xl items-baseline justify-between px-5 pt-8">
        <Link to="/" className="flex items-center gap-2">
          <Waves className="size-4 text-primary" />
          <span className="text-sm font-medium tracking-wide">Still Waters</span>
        </Link>
        <Link to="/" className="text-xs text-muted-foreground hover:text-foreground">
          Back to verses →
        </Link>
      </header>

      <section className="mx-auto max-w-2xl px-5 pb-20 pt-14 text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-primary">
          Support Still Waters
        </p>
        <h1 className="mt-4 text-balance text-4xl font-medium leading-tight sm:text-5xl">
          Beside quiet waters.
        </h1>
        <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-muted-foreground">
          A verse when you need it. No ads, no tracking, no noise — and it stays
          that way because a few people choose to help.
        </p>
      </section>

      <section className="mx-auto grid max-w-2xl gap-4 px-5 sm:grid-cols-2">
        <div className="relative flex flex-col rounded-2xl border border-primary bg-card p-6">
          <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-primary-foreground">
            Keeper of the waters
          </span>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
            Supporter
          </p>
          <p className="mt-3 text-4xl font-medium">
            $1.99<span className="text-lg text-muted-foreground">/mo</span>
          </p>
          <p className="mt-1 text-xs text-muted-foreground">or $19/year</p>
          <ul className="mt-5 flex-1 space-y-2.5 text-sm">
            {[
              "Keeps Still Waters free & ad-free",
              "Early access to new verse packs",
              "Priority: request a collection",
              "A quiet thank-you in the app credits",
            ].map((f) => (
              <li key={f} className="flex gap-2">
                <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                {f}
              </li>
            ))}
          </ul>
          <a
            href={STRIPE_LINKS.supporter}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            style={{ opacity: paymentsReady ? 1 : 0.6 }}
          >
            <Heart className="size-4" /> Become a supporter
          </a>
        </div>

        <div className="flex flex-col rounded-2xl border border-border bg-card p-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Life Pass
          </p>
          <p className="mt-3 text-4xl font-medium">
            $7.99<span className="text-lg text-muted-foreground">/mo</span>
          </p>
          <p className="mt-1 text-xs text-muted-foreground">or $59/year</p>
          <ul className="mt-5 flex-1 space-y-2.5 text-sm text-muted-foreground">
            {[
              "Still Waters supporter, included",
              "Drift Pro — sleep soundscapes",
              "Stillpoint Pro — guided breathing",
              "Attention Gate Pro — mindful pings",
              "Every future app, Pro on day one",
            ].map((f) => (
              <li key={f} className="flex gap-2">
                <Sparkles className="mt-0.5 size-4 shrink-0 text-primary" />
                {f}
              </li>
            ))}
          </ul>
          <a
            href={STRIPE_LINKS.pass}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center justify-center rounded-lg border border-border px-4 py-3 text-sm font-medium transition-colors hover:border-foreground"
            style={{ opacity: paymentsReady ? 1 : 0.6 }}
          >
            Get the Pass
          </a>
        </div>
      </section>

      <p className="mt-6 flex items-center justify-center gap-1.5 text-center text-xs text-muted-foreground">
        <ShieldCheck className="size-3.5" /> Secure checkout via Stripe · cancel
        anytime
      </p>
      {!paymentsReady && (
        <p className="mt-2 text-center text-xs text-primary">
          Checkout links go live shortly — thank you for checking.
        </p>
      )}

      <section className="mx-auto max-w-xl space-y-4 px-5 pb-24 pt-14">
        <h2 className="text-center text-2xl font-medium">Fair questions</h2>
        {FAQ.map(({ q, a }) => (
          <div key={q} className="rounded-xl border border-border bg-card p-5">
            <h3 className="mb-1.5 font-semibold text-sm">{q}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{a}</p>
          </div>
        ))}
        <p className="pt-4 text-center text-xs italic text-muted-foreground">
          "He leadeth me beside the still waters. He restoreth my soul." — Psalm 23
        </p>
      </section>
    </main>
  );
}
