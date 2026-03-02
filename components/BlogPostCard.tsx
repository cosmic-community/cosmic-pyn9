import Link from 'next/link';
import type { BlogPost } from '@/types';
import { getMetafieldValue } from '@/lib/cosmic'; // Changed: Import safe value extractor

export default function BlogPostCard({ post }: { post: BlogPost }) {
  const featuredImage = post.metadata?.featured_image;
  const author = post.metadata?.author;
  // Changed: Use getMetafieldValue to safely handle published_date in case it's an object
  const publishedDate = getMetafieldValue(post.metadata?.published_date) || post.created_at;

  const formattedDate = publishedDate
    ? new Date(publishedDate).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
      })
    : '';

  // Changed: Safely extract content string
  const contentRaw = getMetafieldValue(post.metadata?.content);

  return (
    <Link href={`/blog/${post.slug}`} className="group">
      <article className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-lg">
        <div className="relative h-48 w-full overflow-hidden bg-gradient-to-br from-indigo-100 to-purple-100">
          {featuredImage?.imgix_url ? (
            <img
              src={`${featuredImage.imgix_url}?w=800&h=400&fit=crop&auto=format,compress`}
              alt={post.title}
              width={400}
              height={200}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-5xl text-indigo-300">
              📝
            </div>
          )}
        </div>

        <div className="p-6">
          <div className="flex items-center gap-2 text-xs text-gray-500">
            {formattedDate && <time dateTime={publishedDate}>{formattedDate}</time>}
            {author && (
              <>
                <span>·</span>
                <span>{typeof author === 'object' && author !== null && 'title' in author ? (author as { title: string }).title : getMetafieldValue(author)}</span>
              </>
            )}
          </div>

          <h3 className="mt-2 text-lg font-semibold leading-snug text-gray-900 transition-colors group-hover:text-indigo-600">
            {post.title}
          </h3>

          {contentRaw && (
            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-gray-600">
              {contentRaw.replace(/<[^>]*>/g, '').substring(0, 150)}...
            </p>
          )}

          <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-indigo-600">
            Read more
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
            </svg>
          </span>
        </div>
      </article>
    </Link>
  );
}