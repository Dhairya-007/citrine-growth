import Link from 'next/link';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const SERVICES = [
  'Shopify Development',
  'Magento Development',
  'WordPress Development',
  'UI/UX Design',
  'Digital Marketing',
  'MERN Stack',
];

const LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact Us', href: '/contact' },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="container-x grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-gold font-black text-gold-foreground">
              C
            </span>
            <span className="text-lg font-bold text-foreground">
              Citrine<span className="text-gold">Growth</span>
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
            A premium digital agency helping ambitious brands design, build and scale
            unforgettable digital experiences.
          </p>
          <div className="mt-5 flex gap-3">
            {[Facebook, Twitter, Instagram, Linkedin].map((I, i) => (
              <a
                key={i}
                href="#"
                aria-label="social"
                className="grid h-9 w-9 place-items-center rounded-full border border-border text-muted-foreground hover:border-gold hover:text-gold"
              >
                <I size={16} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">Quick Links</h4>
          <ul className="space-y-3 text-sm">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-muted-foreground hover:text-gold">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">Services</h4>
          <ul className="space-y-3 text-sm">
            {SERVICES.map((s) => (
              <li key={s}>
                <Link href="/services" className="text-muted-foreground hover:text-gold">
                  {s}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">Contact</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-3">
              <MapPin size={16} className="mt-0.5 text-gold" />
              221B Innovation Ave, Suite 400, San Francisco, CA
            </li>
            <li className="flex items-center gap-3">
              <Phone size={16} className="text-gold" />
              <a href="tel:+15551234567" className="hover:text-gold">
                +1 (555) 123-4567
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={16} className="text-gold" />
              <a href="mailto:hello@citrinegrowth.com" className="hover:text-gold">
                hello@citrinegrowth.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-5 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Citrine Growth. All rights reserved.</p>
          <p>
            Built with Next.js &amp; NestJS ·{' '}
            <Link href="/admin/login" className="hover:text-gold">
              Admin
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
