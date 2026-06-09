import { Suspense } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { PageHeader } from '@/components/layout/PageHeader';
import { BlogCard } from '@/components/BlogCard';
import { BlogFilter } from '@/components/BlogFilter';
import { apiGet } from '@/lib/api';
import type { BlogPost, Category } from '@/lib/types';

export const metadata = { title: 'Blog — Citrine Growth' };
export const dynamic = 'force-dynamic';

export default async function BlogPage({
  searchParams,
}: {
  searchParams: { category?: string };
}) {
  const category = searchParams.category || '';
  const [posts, categories] = await Promise.all([
    apiGet<BlogPost[]>(`/blog${category ? `?category=${category}` : ''}`, []),
    apiGet<Category[]>('/categories', []),
  ]);

  return (
    <>
      <Navbar />
      <main>
        <PageHeader
          crumb="Blog"
          title="Insights from the Citrine team"
          subtitle="Practical guides on ecommerce, web development, design and digital marketing — from the people doing the work."
        />
        <section className="py-16 lg:py-20">
          <div className="container-x">
            <div className="mb-10">
              <Suspense fallback={null}>
                <BlogFilter categories={categories} />
              </Suspense>
            </div>

            {posts.length === 0 ? (
              <p className="py-20 text-center text-muted-foreground">
                No articles found in this category yet. Check back soon!
              </p>
            ) : (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {posts.map((p) => (
                  <BlogCard key={p.id} post={p} />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
