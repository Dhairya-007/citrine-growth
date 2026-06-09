import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import { ContactForm } from '@/components/ContactForm';

const DETAILS = [
  { icon: MapPin, label: 'Office', value: '221B Innovation Ave, Suite 400, San Francisco, CA' },
  { icon: Phone, label: 'Phone', value: '+1 (555) 123-4567', href: 'tel:+15551234567' },
  { icon: Mail, label: 'Email', value: 'hello@citrinegrowth.com', href: 'mailto:hello@citrinegrowth.com' },
  { icon: Clock, label: 'Hours', value: 'Mon–Fri · 9:00am – 6:00pm PST' },
];

export function ContactSection() {
  return (
    <section id="contact" className="py-20 lg:py-28">
      <div className="container-x">
        <div className="mb-14 max-w-2xl">
          <span className="eyebrow">Get In Touch</span>
          <h2 className="section-title mt-5">
            Let&apos;s build your <span className="gold-text">growth engine</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Tell us about your project and we&apos;ll get back to you within one business day.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              {DETAILS.map((d) => (
                <div key={d.label} className="card">
                  <d.icon className="mb-3 text-gold" size={22} />
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">{d.label}</p>
                  {d.href ? (
                    <a href={d.href} className="mt-1 block text-sm text-foreground hover:text-gold">
                      {d.value}
                    </a>
                  ) : (
                    <p className="mt-1 text-sm text-foreground">{d.value}</p>
                  )}
                </div>
              ))}
            </div>
            <div className="overflow-hidden rounded-2xl border border-border">
              <iframe
                title="Citrine Growth location"
                className="h-64 w-full grayscale"
                loading="lazy"
                src="https://www.openstreetmap.org/export/embed.html?bbox=-122.42%2C37.76%2C-122.39%2C37.79&layer=mapnik"
              />
            </div>
          </div>

          <div className="card">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
