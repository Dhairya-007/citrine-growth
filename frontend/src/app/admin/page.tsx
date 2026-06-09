'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { FileText, Inbox, Boxes, MessageSquare, ArrowRight } from 'lucide-react';
import { AdminShell } from '@/components/admin/AdminShell';
import { apiFetch } from '@/lib/api';
import { getToken } from '@/lib/auth';
import type { BlogPost, ContactSubmission, Service, Testimonial } from '@/lib/types';

export default function AdminDashboard() {
  const [counts, setCounts] = useState({ posts: 0, unread: 0, services: 0, testimonials: 0 });
  const [recent, setRecent] = useState<ContactSubmission[]>([]);

  useEffect(() => {
    const token = getToken();
    if (!token) return;
    (async () => {
      const [posts, contacts, services, testimonials] = await Promise.all([
        apiFetch<BlogPost[]>('/blog/admin/all', { token }).catch(() => []),
        apiFetch<ContactSubmission[]>('/contact', { token }).catch(() => []),
        apiFetch<Service[]>('/services').catch(() => []),
        apiFetch<Testimonial[]>('/testimonials').catch(() => []),
      ]);
      setCounts({
        posts: posts.length,
        unread: contacts.filter((c) => !c.read).length,
        services: services.length,
        testimonials: testimonials.length,
      });
      setRecent(contacts.slice(0, 5));
    })();
  }, []);

  const cards = [
    { label: 'Blog Posts', value: counts.posts, icon: FileText, href: '/admin/blog' },
    { label: 'Unread Messages', value: counts.unread, icon: Inbox, href: '/admin/contact' },
    { label: 'Services', value: counts.services, icon: Boxes, href: '/services' },
    { label: 'Testimonials', value: counts.testimonials, icon: MessageSquare, href: '/' },
  ];

  return (
    <AdminShell>
      <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
      <p className="mt-1 text-sm text-muted-foreground">Welcome back — here&apos;s your site at a glance.</p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => (
          <Link key={c.label} href={c.href} className="card hover:border-gold/40">
            <c.icon className="mb-3 text-gold" size={22} />
            <p className="text-3xl font-bold text-foreground">{c.value}</p>
            <p className="mt-1 text-sm text-muted-foreground">{c.label}</p>
          </Link>
        ))}
      </div>

      <div className="mt-8 card">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-semibold text-foreground">Recent messages</h2>
          <Link href="/admin/contact" className="inline-flex items-center gap-1 text-sm text-gold">
            View all <ArrowRight size={14} />
          </Link>
        </div>
        {recent.length === 0 ? (
          <p className="py-8 text-center text-sm text-muted-foreground">No messages yet.</p>
        ) : (
          <ul className="divide-y divide-border/60">
            {recent.map((m) => (
              <li key={m.id} className="flex items-center justify-between gap-4 py-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-foreground">
                    {m.name} {!m.read && <span className="ml-2 rounded-full bg-gold/20 px-2 py-0.5 text-xs text-gold">new</span>}
                  </p>
                  <p className="truncate text-xs text-muted-foreground">{m.email} · {m.message}</p>
                </div>
                <span className="shrink-0 text-xs text-muted-foreground">
                  {new Date(m.createdAt).toLocaleDateString()}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </AdminShell>
  );
}
