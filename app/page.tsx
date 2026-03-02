import HeroSection from '@/components/HeroSection';
import FeaturesSection from '@/components/FeaturesSection';
import PricingSection from '@/components/PricingSection';
import TeamSection from '@/components/TeamSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import BlogPreviewSection from '@/components/BlogPreviewSection';
import {
  getFeatures,
  getPricingTiers,
  getTeamMembers,
  getTestimonials,
  getBlogPosts,
} from '@/lib/cosmic';

export const revalidate = 60;

export default async function HomePage() {
  const [features, pricingTiers, teamMembers, testimonials, blogPosts] = await Promise.all([
    getFeatures(),
    getPricingTiers(),
    getTeamMembers(),
    getTestimonials(),
    getBlogPosts(),
  ]);

  return (
    <>
      <HeroSection />
      <FeaturesSection features={features} />
      <PricingSection tiers={pricingTiers} />
      <TeamSection members={teamMembers} />
      <TestimonialsSection testimonials={testimonials} />
      <BlogPreviewSection posts={blogPosts} />

      {/* CTA Section */}
      <section className="bg-gradient-hero py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Ready to get started?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-gray-300">
            Join thousands of teams already building with Cosmic. Start your free trial today.
          </p>
          <a
            href="/#pricing"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-8 py-3.5 text-base font-semibold text-gray-900 shadow-lg transition-all hover:bg-gray-100 hover:shadow-xl"
          >
            Start Free Trial
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
            </svg>
          </a>
        </div>
      </section>
    </>
  );
}