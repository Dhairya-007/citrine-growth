import { Star } from 'lucide-react';

const BRANDS = ['Bloom & Co', 'NorthPeak', 'Lumen Health', 'Vantage', 'Atlas SaaS', 'Aurora', 'Meridian', 'Coastal'];

export function Brands() {
  return (
    <section className="border-y border-border bg-surface py-10">
      <div className="container-x">
        <div className="mb-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-muted-foreground">Trusted by 250+ ambitious brands worldwide</p>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={16} className="fill-gold text-gold" />
              ))}
            </span>
            <span className="font-semibold text-foreground">4.9/5</span>
            <span className="text-muted-foreground">· 1,200+ reviews</span>
          </div>
        </div>

        <div className="no-scrollbar overflow-hidden">
          <div className="flex w-max animate-marquee items-center gap-12">
            {[...BRANDS, ...BRANDS].map((b, i) => (
              <span
                key={i}
                className="whitespace-nowrap text-xl font-semibold tracking-wide text-muted-foreground/70 grayscale transition hover:text-gold"
              >
                {b}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
