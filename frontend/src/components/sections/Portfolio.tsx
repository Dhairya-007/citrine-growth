import { ArrowUpRight } from 'lucide-react';
import type { Project } from '@/lib/types';

export function Portfolio({ projects }: { projects: Project[] }) {
  if (!projects.length) return null;
  return (
    <section id="portfolio" className="border-y border-border bg-surface py-20 lg:py-28">
      <div className="container-x">
        <div className="mb-14 max-w-2xl">
          <span className="eyebrow">Our Work</span>
          <h2 className="section-title mt-5">
            Recent <span className="gold-text">projects</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            A snapshot of the brands we&apos;ve helped design, build and scale.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <a
              key={p.id}
              href={p.url || '#'}
              className="group relative overflow-hidden rounded-2xl border border-border"
            >
              <img
                src={p.image || 'https://picsum.photos/800/600'}
                alt={p.title}
                className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <span className="text-xs font-semibold uppercase tracking-wider text-gold">
                  {p.category}
                </span>
                <h3 className="mt-1 flex items-center gap-2 text-lg font-semibold text-ink-foreground">
                  {p.title}
                  <ArrowUpRight size={18} className="opacity-0 transition group-hover:opacity-100" />
                </h3>
                <p className="mt-1 text-sm text-ink-foreground/80">{p.description}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
