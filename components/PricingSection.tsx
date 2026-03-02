import type { PricingTier } from '@/types';
import { getMetafieldValue } from '@/lib/cosmic'; // Changed: Import safe value extractor

export default function PricingSection({ tiers }: { tiers: PricingTier[] }) {
  if (!tiers || tiers.length === 0) {
    return null;
  }

  return (
    <section id="pricing" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600">Pricing</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Simple, transparent pricing
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-gray-600">
            Choose the plan that fits your team. No hidden fees, no surprises.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-5xl gap-8 lg:grid-cols-3">
          {tiers.map((tier) => {
            const isHighlighted = tier.metadata?.highlighted;
            // Changed: Use getMetafieldValue to safely extract strings from potential {key, value} objects
            const planFeaturesRaw = getMetafieldValue(tier.metadata?.plan_features);
            const planFeatures = planFeaturesRaw
              ? planFeaturesRaw.split('\n').filter((f) => f.trim())
              : [];
            const price = getMetafieldValue(tier.metadata?.price) || '$0';
            const billingPeriod = getMetafieldValue(tier.metadata?.billing_period);
            const ctaLabel = getMetafieldValue(tier.metadata?.cta_label) || 'Get Started';

            return (
              <div
                key={tier.id}
                className={`relative rounded-2xl border p-8 transition-all duration-300 hover:-translate-y-1 ${
                  isHighlighted
                    ? 'border-indigo-500 bg-white shadow-xl shadow-indigo-500/15 ring-1 ring-indigo-500'
                    : 'border-gray-200 bg-white shadow-sm hover:shadow-lg'
                }`}
              >
                {isHighlighted && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-gradient-cta px-4 py-1 text-xs font-semibold text-white shadow-md">
                    Most Popular
                  </div>
                )}

                <h3 className="text-lg font-semibold text-gray-900">{tier.title}</h3>

                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold tracking-tight text-gray-900">
                    {price}
                  </span>
                  {billingPeriod && (
                    <span className="text-sm font-medium text-gray-500">
                      /{billingPeriod}
                    </span>
                  )}
                </div>

                <ul className="mt-8 space-y-3">
                  {planFeatures.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3 text-sm text-gray-600">
                      <svg
                        className={`mt-0.5 h-5 w-5 flex-shrink-0 ${
                          isHighlighted ? 'text-indigo-500' : 'text-green-500'
                        }`}
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                      {feature.trim()}
                    </li>
                  ))}
                </ul>

                <button
                  className={`mt-8 w-full rounded-xl py-3 text-sm font-semibold transition-all ${
                    isHighlighted
                      ? 'bg-gradient-cta text-white shadow-md shadow-indigo-500/25 hover:shadow-lg hover:shadow-indigo-500/30'
                      : 'border border-gray-300 bg-white text-gray-900 hover:border-indigo-300 hover:bg-indigo-50'
                  }`}
                >
                  {ctaLabel}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}