import type { Feature } from '@/types';
import { getMetafieldValue } from '@/lib/cosmic'; // Changed: Import safe value extractor

const iconMap: Record<string, string> = {
  '🚀': '🚀',
  '⚡': '⚡',
  '🔒': '🔒',
  '🎨': '🎨',
  '📊': '📊',
  '🤝': '🤝',
  '💡': '💡',
  '🔧': '🔧',
};

export default function FeaturesSection({ features }: { features: Feature[] }) {
  if (!features || features.length === 0) {
    return null;
  }

  return (
    <section id="features" className="bg-gray-50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600">Features</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Everything you need to succeed
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-gray-600">
            Powerful tools designed to help your team work smarter and ship faster.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-5xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            // Changed: Use getMetafieldValue to safely extract string from potential {key, value} object
            const icon = getMetafieldValue(feature.metadata?.icon) || '✨';
            const description = getMetafieldValue(feature.metadata?.description) || 'Discover this powerful feature.';
            return (
              <div
                key={feature.id}
                className="group rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-500/10"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-2xl transition-colors group-hover:bg-indigo-100">
                  {iconMap[icon] || icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}