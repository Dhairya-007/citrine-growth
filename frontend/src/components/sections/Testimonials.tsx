'use client';

import { useState } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import type { Testimonial } from '@/lib/types';

export function Testimonials({ testimonials }: { testimonials: Testimonial[] }) {
  const [i, setI] = useState(0);
  if (!testimonials.length) return null;

  const t = testimonials[i];
  const prev = () => setI((p) => (p - 1 + testimonials.length) % testimonials.length);
  const next = () => setI((p) => (p + 1) % testimonials.length);

  return (
    <section className="py-20 lg:py-28">
      <div className="container-x">
        <div className="mb-14 max-w-2xl">
          <span className="eyebrow">Testimonials</span>
          <h2 className="section-title mt-5">
            What our <span className="gold-text">clients say</span>
          </h2>
        </div>

        <div className="relative mx-auto max-w-3xl rounded-3xl border border-border bg-card p-8 sm:p-12">
          <Quote className="absolute right-8 top-8 text-gold/20" size={64} />
          <div className="mb-5 flex">
            {Array.from({ length: t.rating }).map((_, k) => (
              <Star key={k} size={18} className="fill-gold text-gold" />
            ))}
          </div>
          <p className="text-xl leading-relaxed text-foreground">&ldquo;{t.content}&rdquo;</p>
          <div className="mt-8 flex items-center justify-between">
            <div className="flex items-center gap-4">
              {t.avatar && (
                <img src={t.avatar} alt={t.name} className="h-12 w-12 rounded-full object-cover" />
              )}
              <div>
                <p className="font-semibold text-foreground">{t.name}</p>
                <p className="text-sm text-muted-foreground">
                  {t.role}, {t.company}
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={prev}
                aria-label="previous"
                className="grid h-10 w-10 place-items-center rounded-full border border-border text-foreground hover:border-gold hover:text-gold"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={next}
                aria-label="next"
                className="grid h-10 w-10 place-items-center rounded-full border border-border text-foreground hover:border-gold hover:text-gold"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6 flex justify-center gap-2">
          {testimonials.map((_, k) => (
            <button
              key={k}
              onClick={() => setI(k)}
              aria-label={`testimonial ${k + 1}`}
              className={`h-2 rounded-full transition-all ${
                k === i ? 'w-8 bg-gold' : 'w-2 bg-muted-foreground/30'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
