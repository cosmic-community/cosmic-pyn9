// app/blog/[slug]/page.tsx
import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { getBlogPost, getBlogPosts } from '@/lib/cosmic';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPost(slug);

  if (!post) {
    return { title: 'Post Not Found – Cosmic' };
  }

  const description = post.metadata?.content
    ? post.metadata.content.replace(/<[^>]*>/g, '').substring(0, 155) + '...'
    : 'Read this article on the Cosmic blog.';

  return {
    title: `${post.title} – Cosmic Blog`,
    description,
  };
}

export const revalidate = 60;

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getBlogPost(slug);

  if (!post) {
    notFound();
  }

  const featuredImage = post.metadata?.featured_image;
  const author = post.metadata?.author;
  const publishedDate = post.metadata?.published_date || post.created_at;

  const formattedDate = publishedDate
    ? new Date(publishedDate).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : '';

  return (
    <article className="bg-white">
      {/* Post Header */}
      <div className="bg-gradient-hero py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-300 transition-colors hover:text-white"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5" /><path d="m12 19-7-7 7-7" />
            </svg>
            Back to Blog
          </Link>

          <h1 className="mt-6 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {post.title}
          </h1>

          <div className="mt-6 flex items-center gap-4">
            {author && (
              <div className="flex items-center gap-3">
                {author.metadata?.headshot?.imgix_url ? (
                  <img
                    src={`${author.metadata.headshot.imgix_url}?w=96&h=96&fit=crop&auto=format,compress`}
                    alt={author.title}
                    width={40}
                    height={40}
                    className="h-10 w-10 rounded-full object-cover ring-2 ring-white/20"
                  />
                ) : (
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-600 text-sm font-semibold text-white">
                    {author.title.charAt(0).toUpperCase()}
                  </div>
                )}
                <div>
                  <p className="text-sm font-semibold text-white">{author.title}</p>
                  {author.metadata?.role && (
                    <p className="text-xs text-gray-400">{author.metadata.role}</p>
                  )}
                </div>
              </div>
            )}
            {formattedDate && (
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <span>·</span>
                <time dateTime={publishedDate}>{formattedDate}</time>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Featured Image */}
      {featuredImage?.imgix_url && (
        <div className="mx-auto -mt-8 max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-2xl shadow-2xl">
            <img
              src={`${featuredImage.imgix_url}?w=1600&h=800&fit=crop&auto=format,compress`}
              alt={post.title}
              width={800}
              height={400}
              className="h-auto w-full object-cover"
            />
          </div>
        </div>
      )}

      {/* Post Content */}
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        {post.metadata?.content ? (
          <div
            className="prose prose-lg prose-gray max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-a:text-indigo-600 prose-a:no-underline hover:prose-a:text-indigo-800 prose-img:rounded-xl"
            dangerouslySetInnerHTML={{ __html: post.metadata.content }}
          />
        ) : (
          <p className="text-gray-600">This post has no content yet.</p>
        )}

        {/* Author Bio */}
        {author && author.metadata?.bio && (
          <div className="mt-12 rounded-2xl border border-gray-200 bg-gray-50 p-6 sm:p-8">
            <div className="flex items-start gap-4">
              {author.metadata?.headshot?.imgix_url ? (
                <img
                  src={`${author.metadata.headshot.imgix_url}?w=128&h=128&fit=crop&auto=format,compress`}
                  alt={author.title}
                  width={56}
                  height={56}
                  className="h-14 w-14 rounded-full object-cover"
                />
              ) : (
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-indigo-100 text-xl font-semibold text-indigo-600">
                  {author.title.charAt(0).toUpperCase()}
                </div>
              )}
              <div>
                <p className="text-sm font-semibold text-gray-500">Written by</p>
                <p className="text-lg font-bold text-gray-900">{author.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-gray-600">{author.metadata.bio}</p>
                {author.metadata?.linkedin_url && (
                  <a
                    href={author.metadata.linkedin_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 hover:text-indigo-800"
                  >
                    Connect on LinkedIn →
                  </a>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="mt-12 border-t border-gray-200 pt-8 text-center">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 rounded-xl border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-900 transition-all hover:border-indigo-300 hover:bg-indigo-50"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5" /><path d="m12 19-7-7 7-7" />
            </svg>
            All Blog Posts
          </Link>
        </div>
      </div>
    </article>
  );
}