'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Mail, Phone, Menu, X, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

const NAV = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact Us', href: '/contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50">
      {/* Top bar */}
      <div className="hidden bg-ink text-ink-foreground/80 md:block">
        <div className="container-x flex h-10 items-center justify-between text-xs">
          <div className="flex items-center gap-6">
            <a href="tel:+15551234567" className="flex items-center gap-2 hover:text-gold">
              <Phone size={14} /> +1 (555) 123-4567
            </a>
            <a href="mailto:hello@citrinegrowth.com" className="flex items-center gap-2 hover:text-gold">
              <Mail size={14} /> hello@citrinegrowth.com
            </a>
          </div>
          <div className="flex items-center gap-4">
            {[Facebook, Twitter, Instagram, Linkedin].map((I, i) => (
              <a key={i} href="#" className="text-ink-foreground/70 hover:text-gold" aria-label="social">
                <I size={15} />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div
        className={`border-b transition-colors ${
          scrolled
            ? 'border-border bg-background/90 backdrop-blur-md'
            : 'border-transparent bg-background/70 backdrop-blur'
        }`}
      >
        <div className="container-x flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-gold font-black text-gold-foreground">
              C
            </span>
            <span className="text-lg font-bold text-foreground">
              Citrine<span className="text-gold">Growth</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-gold"
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <ThemeToggle />
            <Link href="/contact" className="btn-primary">
              Start Your Project
            </Link>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle />
            <button
              className="text-foreground"
              onClick={() => setOpen((o) => !o)}
              aria-label="menu"
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="border-t border-border bg-background lg:hidden">
            <nav className="container-x flex flex-col py-4">
              {NAV.map((n) => (
                <Link
                  key={n.href}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className="py-2 text-foreground hover:text-gold"
                >
                  {n.label}
                </Link>
              ))}
              <Link href="/contact" onClick={() => setOpen(false)} className="btn-primary mt-3">
                Start Your Project
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
