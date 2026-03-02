import type { Metadata } from 'next';
import { getBlogPosts } from '@/lib/cosmic';
import BlogPostCard from '@/components/BlogPostCard';

export const metadata: Metadata = {
  title: 'Blog – Cosmic',
  description: 'Read the latest articles, insights, and updates from the Cosmic team.',
};

export const revalidate = 60;

export default async function BlogPage() {
  const posts = await getBlogPosts();

  return (
    <div className="bg-white">
      {/* Blog Header */}
      <div className="bg-gradient-hero py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-indigo-400">Blog</p>
            <h1 className="mt-2 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Insights & Updates
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-gray-300">
              Stay up to date with the latest from our team — product updates, engineering deep-dives, and more.
            </p>
          </div>
        </div>
      </div>

      {/* Blog Posts Grid */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        {posts.length === 0 ? (
          <div className="py-20 text-center">
            <p className="text-5xl">📝</p>
            <h2 className="mt-4 text-xl font-semibold text-gray-900">No posts yet</h2>
            <p className="mt-2 text-gray-600">
              Check back soon — we&apos;re working on some great content.
            </p>
          </div>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <BlogPostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}