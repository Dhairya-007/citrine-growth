'use client';

import { useState } from 'react';
import { Send, CheckCircle2, Loader2 } from 'lucide-react';
import { apiFetch } from '@/lib/api';

const initial = { name: '', email: '', phone: '', subject: '', message: '' };

export function ContactForm() {
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [error, setError] = useState('');

  const update = (k: keyof typeof initial) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('loading');
    setError('');
    try {
      await apiFetch('/contact', {
        method: 'POST',
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone || undefined,
          subject: form.subject || undefined,
          message: form.message,
        }),
      });
      setStatus('success');
      setForm(initial);
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : 'Something went wrong');
    }
  }

  if (status === 'success') {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-gold/30 bg-card p-10 text-center">
        <CheckCircle2 size={48} className="text-gold" />
        <h3 className="mt-4 text-xl font-semibold text-foreground">Message sent!</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Thanks for reaching out. We&apos;ll get back to you within one business day.
        </p>
        <button onClick={() => setStatus('idle')} className="btn-ghost mt-6">
          Send another
        </button>
      </div>
    );
  }

  const field = 'w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground placeholder-muted-foreground outline-none transition focus:border-gold';

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <input className={field} placeholder="Your name *" required value={form.name} onChange={update('name')} />
        <input className={field} type="email" placeholder="Email address *" required value={form.email} onChange={update('email')} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <input className={field} placeholder="Phone (optional)" value={form.phone} onChange={update('phone')} />
        <input className={field} placeholder="Subject (optional)" value={form.subject} onChange={update('subject')} />
      </div>
      <textarea
        className={`${field} min-h-[140px] resize-y`}
        placeholder="Tell us about your project *"
        required
        minLength={10}
        value={form.message}
        onChange={update('message')}
      />
      {status === 'error' && <p className="text-sm text-red-400">{error}</p>}
      <button type="submit" disabled={status === 'loading'} className="btn-primary w-full sm:w-auto">
        {status === 'loading' ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
        {status === 'loading' ? 'Sending…' : 'Send Message'}
      </button>
    </form>
  );
}
