'use client';

import { useEffect, useState } from 'react';
import { Mail, Phone, Trash2, MailOpen, Circle } from 'lucide-react';
import { AdminShell } from '@/components/admin/AdminShell';
import { apiFetch } from '@/lib/api';
import { getToken } from '@/lib/auth';
import type { ContactSubmission } from '@/lib/types';

export default function AdminContactPage() {
  const [items, setItems] = useState<ContactSubmission[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  const token = () => getToken() || undefined;

  async function load() {
    setLoading(true);
    const data = await apiFetch<ContactSubmission[]>('/contact', { token: token() }).catch(() => []);
    setItems(data);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  async function toggleRead(item: ContactSubmission) {
    await apiFetch(`/contact/${item.id}/read`, {
      method: 'PATCH',
      token: token(),
      body: JSON.stringify({ read: !item.read }),
    }).catch(() => {});
    setItems((list) => list.map((i) => (i.id === item.id ? { ...i, read: !i.read } : i)));
  }

  async function remove(id: string) {
    if (!confirm('Delete this message?')) return;
    await apiFetch(`/contact/${id}`, { method: 'DELETE', token: token() }).catch(() => {});
    setItems((list) => list.filter((i) => i.id !== id));
  }

  const visible = filter === 'unread' ? items.filter((i) => !i.read) : items;
  const unreadCount = items.filter((i) => !i.read).length;

  return (
    <AdminShell>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Contact Inbox</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {items.length} messages · {unreadCount} unread
          </p>
        </div>
        <div className="flex gap-2">
          {(['all', 'unread'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-4 py-2 text-sm capitalize ${
                filter === f ? 'bg-gold text-gold-foreground' : 'border border-border text-muted-foreground'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <p className="py-20 text-center text-muted-foreground">Loading…</p>
      ) : visible.length === 0 ? (
        <p className="py-20 text-center text-muted-foreground">No messages.</p>
      ) : (
        <div className="space-y-4">
          {visible.map((m) => (
            <div
              key={m.id}
              className={`card ${!m.read ? 'border-gold/30' : ''}`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    {!m.read && <Circle size={8} className="fill-gold text-gold" />}
                    <h3 className="font-semibold text-foreground">{m.name}</h3>
                    {m.subject && (
                      <span className="rounded-full bg-muted/50 px-2 py-0.5 text-xs text-muted-foreground">
                        {m.subject}
                      </span>
                    )}
                  </div>
                  <div className="mt-1 flex flex-wrap gap-4 text-xs text-muted-foreground">
                    <a href={`mailto:${m.email}`} className="flex items-center gap-1 hover:text-gold">
                      <Mail size={13} /> {m.email}
                    </a>
                    {m.phone && (
                      <span className="flex items-center gap-1">
                        <Phone size={13} /> {m.phone}
                      </span>
                    )}
                    <span>{new Date(m.createdAt).toLocaleString()}</span>
                  </div>
                </div>
                <div className="flex shrink-0 gap-2">
                  <button
                    onClick={() => toggleRead(m)}
                    title={m.read ? 'Mark unread' : 'Mark read'}
                    className="rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-gold"
                  >
                    <MailOpen size={16} />
                  </button>
                  <button
                    onClick={() => remove(m.id)}
                    className="rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-red-400"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-muted-foreground">
                {m.message}
              </p>
            </div>
          ))}
        </div>
      )}
    </AdminShell>
  );
}
