import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export function CtaBanner() {
  return (
    <section className="py-16">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-3xl border border-gold/30 bg-gradient-to-br from-ink via-ink to-gold px-6 py-16 text-center text-ink-foreground sm:px-12">
          <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-gold/30 blur-3xl" />
          <h2 className="relative text-3xl font-extrabold sm:text-4xl">
            Ready to turn your business into a growth engine?
          </h2>
          <p className="relative mx-auto mt-4 max-w-2xl text-ink-foreground/80">
            Book a free discovery call and we&apos;ll map a clear, ROI-driven plan for your brand —
            no pressure, no jargon.
          </p>
          <div className="relative mt-8">
            <Link href="/contact" className="btn-primary">
              Start Your Project Today <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
