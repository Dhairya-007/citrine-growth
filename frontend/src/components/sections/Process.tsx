const STEPS = [
  { n: '01', title: 'Discovery', desc: 'We dig into your goals, audience and market to define what success looks like.' },
  { n: '02', title: 'Planning', desc: 'A clear roadmap, scope and measurable milestones — no surprises.' },
  { n: '03', title: 'Design', desc: 'Research-led, conversion-focused designs that bring your brand to life.' },
  { n: '04', title: 'Development', desc: 'Clean, scalable, future-proof builds engineered for performance.' },
  { n: '05', title: 'Launch & Optimise', desc: 'We ship, measure and iterate to keep your growth compounding.' },
];

export function Process() {
  return (
    <section className="py-20 lg:py-28">
      <div className="container-x">
        <div className="mb-14 max-w-2xl">
          <span className="eyebrow">How We Work</span>
          <h2 className="section-title mt-5">
            A proven <span className="gold-text">5-step process</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            The same methodology behind every project we deliver — repeatable, transparent and
            results-driven.
          </p>
        </div>

        <div className="relative grid gap-6 md:grid-cols-3 lg:grid-cols-5">
          {STEPS.map((s) => (
            <div key={s.n} className="card relative hover:border-gold/40">
              <span className="text-3xl font-black text-gold/30">{s.n}</span>
              <h3 className="mt-3 text-lg font-semibold text-foreground">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
