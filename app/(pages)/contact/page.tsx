
'use client';
import { useState } from 'react';

export const metadata = { title: 'Contact — FairByte' };

export default function ContactPage() {
  const [status, setStatus] = useState<'idle'|'loading'|'sent'|'error'>('idle');
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('loading');
    setError(null);
    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem('name') as HTMLInputElement).value,
      email: (form.elements.namedItem('email') as HTMLInputElement).value,
      message: (form.elements.namedItem('message') as HTMLTextAreaElement).value,
    };
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const body = await res.json();
      if (!res.ok) throw new Error(body?.error || 'Failed to send');
      setStatus('sent');
      form.reset();
    } catch (err: any) {
      setStatus('error');
      setError(err.message);
    }
  }

  return (
    <div className="container-tight py-16">
      <h1 className="text-4xl font-extrabold text-slate-900">Contact</h1>
      <p className="mt-3 text-slate-600 max-w-2xl">Tell us about your project and we will reply the same day.</p>

      <form onSubmit={onSubmit} className="card p-6 mt-8 grid gap-4 max-w-xl">
        <div>
          <label className="block text-sm font-medium">Name</label>
          <input name="name" required className="mt-1 w-full rounded-xl border px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium">Email</label>
          <input type="email" name="email" required className="mt-1 w-full rounded-xl border px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium">Message</label>
          <textarea name="message" rows={5} required className="mt-1 w-full rounded-xl border px-3 py-2"></textarea>
        </div>
        <button disabled={status==='loading'} className="btn btn-primary w-full">
          {status==='loading' ? 'Sending…' : 'Send message'}
        </button>
        {status==='sent' && <p className="text-green-700">Thanks! We got your message.</p>}
        {status==='error' && <p className="text-red-600">Error: {error}</p>}
      </form>
      <p className="mt-4 text-xs text-slate-500">Note: If email isn’t configured yet, submissions are logged to the server.</p>
    </div>
  );
}
