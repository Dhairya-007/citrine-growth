import Link from 'next/link';
import { BlogCard } from '@/components/BlogCard';
import type { BlogPost } from '@/lib/types';

export function BlogPreview({ posts }: { posts: BlogPost[] }) {
  if (!posts.length) return null;
  return (
    <section className="py-20 lg:py-28">
      <div className="container-x">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="eyebrow">From the Blog</span>
            <h2 className="section-title mt-5">
              Latest <span className="gold-text">articles &amp; insights</span>
            </h2>
          </div>
          <Link href="/blog" className="btn-ghost">
            View all articles
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.slice(0, 3).map((p) => (
            <BlogCard key={p.id} post={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
