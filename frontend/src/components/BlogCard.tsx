import Link from 'next/link';
import { Clock, ArrowRight } from 'lucide-react';
import type { BlogPost } from '@/lib/types';

export function BlogCard({ post }: { post: BlogPost }) {
  const date = new Date(post.createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition hover:border-gold/40">
      <Link href={`/blog/${post.slug}`} className="block overflow-hidden">
        <img
          src={post.coverImage || 'https://picsum.photos/1200/630'}
          alt={post.title}
          className="h-52 w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex items-center gap-3 text-xs text-muted-foreground">
          <span className="rounded-full bg-gold/10 px-3 py-1 font-semibold text-gold">
            {post.category.name}
          </span>
          <span className="flex items-center gap-1">
            <Clock size={13} /> {post.readTime} min read
          </span>
        </div>
        <h3 className="text-lg font-semibold leading-snug text-foreground">
          <Link href={`/blog/${post.slug}`} className="hover:text-gold">
            {post.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-muted-foreground">
          {post.excerpt}
        </p>
        <div className="mt-5 flex items-center justify-between text-sm">
          <span className="text-muted-foreground">{date}</span>
          <Link
            href={`/blog/${post.slug}`}
            className="inline-flex items-center gap-1 font-medium text-gold hover:gap-2"
          >
            Read <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </article>
  );
}
