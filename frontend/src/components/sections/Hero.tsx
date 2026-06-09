import Link from 'next/link';
import { ArrowRight, Star, CheckCircle2 } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* glow */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[680px] -translate-x-1/2 rounded-full bg-gold/20 blur-[120px]" />
      <div className="container-x relative grid items-center gap-12 py-20 lg:grid-cols-2 lg:py-28">
        <div className="animate-fade-up">
          <span className="eyebrow">★ Premium Digital Agency</span>
          <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] text-foreground sm:text-5xl lg:text-6xl">
            We Turn Your Business Into a{' '}
            <span className="gold-text">Growth Engine</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            A premium digital agency helping ambitious brands design, build and scale
            unforgettable digital experiences — from Shopify and Magento to custom web apps and
            full-funnel marketing.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link href="/contact" className="btn-primary">
              Start Your Project <ArrowRight size={18} />
            </Link>
            <Link href="/services" className="btn-ghost">
              Explore Services
            </Link>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <Star size={16} className="fill-gold text-gold" /> 4.9/5 from 1,200+ reviews
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-gold" /> 500+ projects delivered
            </span>
          </div>
        </div>

        <div className="relative animate-fade-up">
          <div className="relative rounded-3xl border border-border bg-gradient-to-br from-muted to-card p-2 shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=900&q=80"
              alt="Citrine Growth team at work"
              className="h-[420px] w-full rounded-2xl object-cover"
            />
          </div>
          {/* floating stat card */}
          <div className="absolute -bottom-6 -left-6 hidden rounded-2xl border border-border bg-card/95 p-5 backdrop-blur md:block">
            <p className="text-3xl font-bold text-gold">184%</p>
            <p className="text-xs text-muted-foreground">avg. conversion increase</p>
          </div>
          <div className="absolute -right-4 top-8 hidden rounded-2xl border border-border bg-card/95 p-4 backdrop-blur md:block">
            <p className="text-2xl font-bold text-foreground">3.2M</p>
            <p className="text-xs text-muted-foreground">organic visits / mo</p>
          </div>
        </div>
      </div>
    </section>
  );
}
