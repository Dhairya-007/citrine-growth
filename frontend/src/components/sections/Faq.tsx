'use client';

import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import type { Faq as FaqType } from '@/lib/types';

export function Faq({ faqs }: { faqs: FaqType[] }) {
  const [open, setOpen] = useState<string | null>(faqs[0]?.id ?? null);
  if (!faqs.length) return null;

  return (
    <section className="border-y border-border bg-surface py-20 lg:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <span className="eyebrow">FAQ</span>
          <h2 className="section-title mt-5">
            Frequently asked <span className="gold-text">questions</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Can&apos;t find what you&apos;re looking for? Reach out and we&apos;ll get back to you
            within one business day.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((f) => {
            const isOpen = open === f.id;
            return (
              <div key={f.id} className="rounded-2xl border border-border bg-card">
                <button
                  onClick={() => setOpen(isOpen ? null : f.id)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-medium text-foreground">{f.question}</span>
                  <span className="shrink-0 text-gold">
                    {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                  </span>
                </button>
                {isOpen && (
                  <p className="px-6 pb-5 text-sm leading-relaxed text-muted-foreground">{f.answer}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
