"use client";
import { FormEvent, useEffect, useState } from 'react';

const API = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000/api';

export default function PublicSupportPage({ params }: { params: Promise<{ slug: string }> }) {
  const [slug, setSlug] = useState('');
  const [company, setCompany] = useState('');
  const [state, setState] = useState<'loading' | 'ready' | 'sent' | 'missing'>('loading');
  const [error, setError] = useState('');
  useEffect(() => { params.then(async ({ slug: pageSlug }) => { setSlug(pageSlug); try { const response = await fetch(`${API}/support/${pageSlug}`); const data = await response.json(); if (!response.ok) throw new Error(); setCompany(data.name); setState('ready'); } catch { setState('missing'); } }); }, [params]);
  async function submit(event: FormEvent<HTMLFormElement>) { event.preventDefault(); setError(''); const form = new FormData(event.currentTarget); try { const response = await fetch(`${API}/support/${slug}/tickets`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ customerName: form.get('customerName'), customerEmail: form.get('customerEmail'), subject: form.get('subject'), message: form.get('message') }) }); const data = await response.json(); if (!response.ok) throw new Error(data.message ?? 'Unable to send your request.'); setState('sent'); } catch (error) { setError(error instanceof Error ? error.message : 'Unable to send your request.'); } }
  if (state === 'loading') return <main className="public-page"><p>Loading support form...</p></main>;
  if (state === 'missing') return <main className="public-page"><section className="public-card"><h1>Support page not found</h1><p>Please check the link and try again.</p></section></main>;
  if (state === 'sent') return <main className="public-page"><section className="public-card success"><span>✓</span><h1>Request received</h1><p>Thanks for contacting {company}. Their support team will review your request.</p></section></main>;
  return <main className="public-page"><form className="public-card" onSubmit={submit}><div className="brand"><span className="brand-mark">R</span><span>resolve<span>desk</span></span></div><p className="eyebrow">Support for {company}</p><h1>How can we help?</h1><p>Send your request directly to the support team.</p><label>Your name<input name="customerName" required maxLength={120} placeholder="Ali Ahmadi" /></label><label>Email address<input name="customerEmail" type="email" required placeholder="ali@example.com" /></label><label>Subject<input name="subject" required maxLength={180} placeholder="What do you need help with?" /></label><label>Message<textarea name="message" required maxLength={5000} placeholder="Tell us more about the issue..." /></label>{error && <p className="auth-error">{error}</p>}<button className="primary" type="submit">Send support request</button><small>Your request will be reviewed by {company}&apos;s support team.</small></form></main>;
}
