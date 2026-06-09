'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import type { Category } from '@/lib/types';

export function BlogFilter({ categories }: { categories: Category[] }) {
  const router = useRouter();
  const params = useSearchParams();
  const active = params.get('category') || '';

  const select = (slug: string) => {
    const q = new URLSearchParams(Array.from(params.entries()));
    if (slug) q.set('category', slug);
    else q.delete('category');
    router.push(`/blog?${q.toString()}`);
  };

  const pill = (isActive: boolean) =>
    `rounded-full px-4 py-2 text-sm font-medium transition ${
      isActive
        ? 'bg-gold text-gold-foreground'
        : 'border border-border text-muted-foreground hover:border-gold hover:text-gold'
    }`;

  return (
    <div className="flex flex-wrap gap-2">
      <button onClick={() => select('')} className={pill(!active)}>
        All
      </button>
      {categories.map((c) => (
        <button key={c.id} onClick={() => select(c.slug)} className={pill(active === c.slug)}>
          {c.name}
          {c._count ? <span className="ml-1 text-xs opacity-70">({c._count.posts})</span> : null}
        </button>
      ))}
    </div>
  );
}
