import { ShieldCheck, Zap, Users, BarChart3, Gem, RefreshCw } from 'lucide-react';

const FEATURES = [
  { icon: Users, title: 'Senior In-House Experts', desc: 'No juniors, no outsourcing. You work directly with the people building your project.' },
  { icon: ShieldCheck, title: 'Transparent Process', desc: 'Clear scope, fixed pricing and weekly updates. You always know where things stand.' },
  { icon: BarChart3, title: 'ROI-Driven Strategy', desc: 'Every decision ladders up to revenue, not vanity metrics.' },
  { icon: Gem, title: 'Premium Design Quality', desc: 'Beautiful, brand-defining experiences crafted down to the pixel.' },
  { icon: Zap, title: 'Scalable Architecture', desc: 'We build on foundations that grow with you, not against you.' },
  { icon: RefreshCw, title: 'Ongoing Optimization', desc: 'We ship, measure and iterate so your growth never stalls.' },
];

export function WhyChooseUs() {
  return (
    <section className="border-y border-border bg-surface py-20 lg:py-28">
      <div className="container-x">
        <div className="mb-14 max-w-2xl">
          <span className="eyebrow">Why Choose Us</span>
          <h2 className="section-title mt-5">
            Built different, on <span className="gold-text">purpose</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            The benefits and standards that make ambitious brands choose Citrine — and stay.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <div key={f.title} className="card hover:border-gold/40">
              <f.icon className="mb-4 text-gold" size={26} />
              <h3 className="text-lg font-semibold text-foreground">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
