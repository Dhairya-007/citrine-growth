import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Icon } from '@/components/ui/Icon';
import type { Service } from '@/lib/types';

export function Services({ services, limit }: { services: Service[]; limit?: number }) {
  const list = limit ? services.slice(0, limit) : services;
  return (
    <section id="services" className="py-20 lg:py-28">
      <div className="container-x">
        <div className="mb-14 max-w-2xl">
          <span className="eyebrow">What We Do</span>
          <h2 className="section-title mt-5">
            End-to-end services for <span className="gold-text">ambitious brands</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            From storefronts to custom software and full-funnel marketing — one senior team,
            every capability you need to grow.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((s) => (
            <div key={s.id} className="card group hover:border-gold/40">
              <div className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-gold/10 text-gold ring-1 ring-gold/20">
                <Icon name={s.icon} size={22} />
              </div>
              <h3 className="text-lg font-semibold text-foreground">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.description}</p>
              <Link
                href="/services"
                className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-gold opacity-0 transition group-hover:opacity-100"
              >
                Learn more <ArrowUpRight size={15} />
              </Link>
            </div>
          ))}
        </div>

        {limit && services.length > limit && (
          <div className="mt-12 text-center">
            <Link href="/services" className="btn-ghost">
              View all services
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
