import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';

const POINTS = [
  'Senior in-house experts on every project',
  'Transparent process & weekly updates',
  'ROI-driven strategy, not vanity metrics',
  'Premium design quality, end to end',
];

export function About() {
  return (
    <section id="about" className="py-20 lg:py-28">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2">
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
            alt="The Citrine Growth team"
            className="h-[440px] w-full rounded-3xl border border-border object-cover"
          />
          <div className="absolute -bottom-6 -right-6 rounded-2xl border border-border bg-gold p-6 text-gold-foreground shadow-xl">
            <p className="text-4xl font-black">10+</p>
            <p className="text-sm font-semibold">Years of experience</p>
          </div>
        </div>

        <div>
          <span className="eyebrow">Who We Are</span>
          <h2 className="section-title mt-5">
            A growth partner, <span className="gold-text">not just an agency</span>
          </h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            Citrine Growth is a premium digital agency built for ambitious brands. We blend
            strategy, design, engineering and marketing under one roof — so you get a single,
            accountable partner obsessed with your results.
          </p>
          <ul className="mt-7 grid gap-3 sm:grid-cols-2">
            {POINTS.map((p) => (
              <li key={p} className="flex items-start gap-3 text-sm text-muted-foreground">
                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-gold" />
                {p}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Link href="/about" className="btn-primary">
              More about us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
