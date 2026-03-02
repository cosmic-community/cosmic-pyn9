import type { Testimonial } from '@/types';
import StarRating from '@/components/StarRating';
import { getMetafieldValue, getMetafieldNumberValue } from '@/lib/cosmic'; // Changed: Import safe value extractors

export default function TestimonialsSection({ testimonials }: { testimonials: Testimonial[] }) {
  if (!testimonials || testimonials.length === 0) {
    return null;
  }

  return (
    <section id="testimonials" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600">Testimonials</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Loved by teams everywhere
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-gray-600">
            Don&apos;t just take our word for it — hear from our customers.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-5xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => {
            const avatar = testimonial.metadata?.avatar;
            // Changed: Use safe extractors for all metafield values
            const rating = getMetafieldNumberValue(testimonial.metadata?.rating, 5);
            const quote = getMetafieldValue(testimonial.metadata?.quote) || 'Great product!';
            const customerName = getMetafieldValue(testimonial.metadata?.customer_name) || 'Happy Customer';
            const company = getMetafieldValue(testimonial.metadata?.company);

            return (
              <div
                key={testimonial.id}
                className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <StarRating rating={rating} />

                <blockquote className="mt-4 text-sm leading-relaxed text-gray-600">
                  &ldquo;{quote}&rdquo;
                </blockquote>

                <div className="mt-6 flex items-center gap-3">
                  {avatar?.imgix_url ? (
                    <img
                      src={`${avatar.imgix_url}?w=96&h=96&fit=crop&auto=format,compress`}
                      alt={customerName}
                      width={40}
                      height={40}
                      className="h-10 w-10 rounded-full object-cover"
                    />
                  ) : (
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 text-sm font-semibold text-indigo-600">
                      {customerName.charAt(0).toUpperCase()}
                    </div>
                  )}
                  <div>
                    <p className="text-sm font-semibold text-gray-900">
                      {customerName}
                    </p>
                    {company && (
                      <p className="text-xs text-gray-500">{company}</p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}