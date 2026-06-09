import Link from 'next/link';
import { notFound } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Clock, Calendar, ArrowLeft, User } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { CtaBanner } from '@/components/sections/CtaBanner';
import { BlogCard } from '@/components/BlogCard';
import { apiGet, API_URL } from '@/lib/api';
import type { BlogPost } from '@/lib/types';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const post = await apiGet<BlogPost | null>(`/blog/${params.slug}`, null);
  if (!post) return { title: 'Article not found — Citrine Growth' };
  return { title: `${post.title} — Citrine Growth`, description: post.excerpt };
}

export default async function BlogDetailPage({ params }: { params: { slug: string } }) {
  // Use raw fetch so a 404 maps to notFound() rather than the fallback.
  let post: BlogPost | null = null;
  try {
    const res = await fetch(`${API_URL}/blog/${params.slug}`, { cache: 'no-store' });
    if (res.ok) post = await res.json();
  } catch {
    /* handled below */
  }
  if (!post) notFound();

  const related = (await apiGet<BlogPost[]>(`/blog?category=${post.category.slug}`, [])).filter(
    (p) => p.id !== post!.id,
  );

  const date = new Date(post.createdAt).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <>
      <Navbar />
      <main>
        <article className="border-b border-border bg-surface">
          <div className="container-x max-w-3xl py-14">
            <Link
              href="/blog"
              className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-gold"
            >
              <ArrowLeft size={15} /> Back to blog
            </Link>
            <span className="rounded-full bg-gold/10 px-3 py-1 text-sm font-semibold text-gold">
              {post.category.name}
            </span>
            <h1 className="mt-5 text-3xl font-extrabold leading-tight text-foreground sm:text-4xl">
              {post.title}
            </h1>
            <div className="mt-5 flex flex-wrap items-center gap-5 text-sm text-muted-foreground">
              <span className="flex items-center gap-2">
                <User size={15} /> {post.author?.name || 'Citrine Team'}
              </span>
              <span className="flex items-center gap-2">
                <Calendar size={15} /> {date}
              </span>
              <span className="flex items-center gap-2">
                <Clock size={15} /> {post.readTime} min read
              </span>
            </div>
          </div>
        </article>

        <div className="container-x max-w-3xl py-12">
          {post.coverImage && (
            <img
              src={post.coverImage}
              alt={post.title}
              className="mb-10 h-[360px] w-full rounded-2xl border border-border object-cover"
            />
          )}
          <div className="prose-citrine">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.content}</ReactMarkdown>
          </div>
        </div>

        {related.length > 0 && (
          <section className="border-t border-border py-16">
            <div className="container-x">
              <h2 className="mb-8 text-2xl font-bold text-foreground">Related articles</h2>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {related.slice(0, 3).map((p) => (
                  <BlogCard key={p.id} post={p} />
                ))}
              </div>
            </div>
          </section>
        )}

        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
