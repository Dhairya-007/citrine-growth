'use client';

import { useEffect, useRef, useState } from 'react';
import type { Stat } from '@/lib/types';

function useCountUp(target: number, run: boolean, duration = 1500) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!run) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(eased * target));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, run, duration]);
  return value;
}

function StatItem({ stat, run }: { stat: Stat; run: boolean }) {
  const value = useCountUp(stat.value, run);
  return (
    <div className="text-center">
      <p className="text-4xl font-black text-foreground sm:text-5xl">
        {value}
        <span className="text-gold">{stat.suffix}</span>
      </p>
      <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
    </div>
  );
}

export function Counter({ stats }: { stats: Stat[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setRun(true);
          obs.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  if (!stats.length) return null;

  return (
    <section className="py-16">
      <div className="container-x" ref={ref}>
        <div className="grid grid-cols-2 gap-8 rounded-3xl border border-border bg-gradient-to-r from-card to-muted px-6 py-12 lg:grid-cols-4">
          {stats.map((s) => (
            <StatItem key={s.id} stat={s} run={run} />
          ))}
        </div>
      </div>
    </section>
  );
}
