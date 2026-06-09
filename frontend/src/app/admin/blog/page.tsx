'use client';

import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, X, Loader2 } from 'lucide-react';
import { AdminShell } from '@/components/admin/AdminShell';
import { apiFetch } from '@/lib/api';
import { getToken } from '@/lib/auth';
import type { BlogPost, Category } from '@/lib/types';

const empty = {
  title: '',
  excerpt: '',
  content: '',
  categoryId: '',
  coverImage: '',
  readTime: 5,
  published: true,
};

type FormState = typeof empty & { id?: string };

export default function AdminBlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<FormState | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const token = () => getToken() || undefined;

  async function load() {
    setLoading(true);
    const [p, c] = await Promise.all([
      apiFetch<BlogPost[]>('/blog/admin/all', { token: token() }).catch(() => []),
      apiFetch<Category[]>('/categories').catch(() => []),
    ]);
    setPosts(p);
    setCategories(c);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  function openNew() {
    setError('');
    setEditing({ ...empty, categoryId: categories[0]?.id || '' });
  }

  function openEdit(p: BlogPost) {
    setError('');
    setEditing({
      id: p.id,
      title: p.title,
      excerpt: p.excerpt,
      content: p.content,
      categoryId: p.categoryId || p.category.id,
      coverImage: p.coverImage || '',
      readTime: p.readTime,
      published: p.published,
    });
  }

  async function save() {
    if (!editing) return;
    setSaving(true);
    setError('');
    const { id, ...body } = editing;
    try {
      if (id) {
        await apiFetch(`/blog/${id}`, { method: 'PATCH', token: token(), body: JSON.stringify(body) });
      } else {
        await apiFetch('/blog', { method: 'POST', token: token(), body: JSON.stringify(body) });
      }
      setEditing(null);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Save failed');
    } finally {
      setSaving(false);
    }
  }

  async function remove(id: string) {
    if (!confirm('Delete this post? This cannot be undone.')) return;
    await apiFetch(`/blog/${id}`, { method: 'DELETE', token: token() }).catch(() => {});
    await load();
  }

  const field =
    'w-full rounded-xl border border-border bg-card px-4 py-2.5 text-sm text-foreground placeholder-muted-foreground outline-none focus:border-gold';

  return (
    <AdminShell>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Blog Posts</h1>
          <p className="mt-1 text-sm text-muted-foreground">{posts.length} posts</p>
        </div>
        <button onClick={openNew} className="btn-primary">
          <Plus size={18} /> New Post
        </button>
      </div>

      {loading ? (
        <p className="py-20 text-center text-muted-foreground">Loading…</p>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-border">
          <table className="w-full text-left text-sm">
            <thead className="bg-card text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-5 py-3">Title</th>
                <th className="px-5 py-3">Category</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Date</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {posts.map((p) => (
                <tr key={p.id} className="hover:bg-muted/60">
                  <td className="max-w-xs truncate px-5 py-3 font-medium text-foreground">{p.title}</td>
                  <td className="px-5 py-3 text-muted-foreground">{p.category.name}</td>
                  <td className="px-5 py-3">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs ${
                        p.published ? 'bg-green-500/15 text-green-400' : 'bg-slate-500/15 text-muted-foreground'
                      }`}
                    >
                      {p.published ? 'Published' : 'Draft'}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-muted-foreground">
                    {new Date(p.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => openEdit(p)} className="rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-gold">
                        <Pencil size={16} />
                      </button>
                      <button onClick={() => remove(p.id)} className="rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-red-400">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Editor modal */}
      {editing && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4" onClick={() => setEditing(null)}>
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border bg-card p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-foreground">
                {editing.id ? 'Edit Post' : 'New Post'}
              </h2>
              <button onClick={() => setEditing(null)} className="text-muted-foreground hover:text-foreground">
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4">
              <input
                className={field}
                placeholder="Title"
                value={editing.title}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
              />
              <textarea
                className={`${field} min-h-[70px]`}
                placeholder="Excerpt (short summary)"
                value={editing.excerpt}
                onChange={(e) => setEditing({ ...editing, excerpt: e.target.value })}
              />
              <textarea
                className={`${field} min-h-[200px] font-mono text-xs`}
                placeholder="Content (Markdown supported)"
                value={editing.content}
                onChange={(e) => setEditing({ ...editing, content: e.target.value })}
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <select
                  className={field}
                  value={editing.categoryId}
                  onChange={(e) => setEditing({ ...editing, categoryId: e.target.value })}
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id} className="bg-card">
                      {c.name}
                    </option>
                  ))}
                </select>
                <input
                  className={field}
                  type="number"
                  placeholder="Read time (min)"
                  value={editing.readTime}
                  onChange={(e) => setEditing({ ...editing, readTime: Number(e.target.value) })}
                />
              </div>
              <input
                className={field}
                placeholder="Cover image URL"
                value={editing.coverImage}
                onChange={(e) => setEditing({ ...editing, coverImage: e.target.value })}
              />
              <label className="flex items-center gap-2 text-sm text-muted-foreground">
                <input
                  type="checkbox"
                  checked={editing.published}
                  onChange={(e) => setEditing({ ...editing, published: e.target.checked })}
                  className="h-4 w-4 accent-gold"
                />
                Published
              </label>

              {error && <p className="text-sm text-red-400">{error}</p>}

              <div className="flex justify-end gap-3 pt-2">
                <button onClick={() => setEditing(null)} className="btn-ghost">
                  Cancel
                </button>
                <button onClick={save} disabled={saving} className="btn-primary">
                  {saving && <Loader2 size={16} className="animate-spin" />}
                  {saving ? 'Saving…' : 'Save Post'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
