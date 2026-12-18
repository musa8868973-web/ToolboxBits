import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { CheckCircle2, Loader2, Mail, Send } from 'lucide-react';
import { api } from '../lib/api';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // honeypot
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setError(null);
    setSuccess(null);

    try {
      const res = await api.sendContact({ name, email, message, website });
      setSuccess(res.message || 'Thanks! We received your message.');
      setName('');
      setEmail('');
      setMessage('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to send message right now.');
    } finally {
      setSending(false);
    }
  };

  const inputClass =
    'w-full rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0B111A] px-4 py-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 transition-colors';

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12 animate-fade-in">
      <Helmet>
        <title>Contact Us — ToolboxBits</title>
        <meta name="description" content="Get in touch with the ToolboxBits team for feedback, bug reports, or tool requests." />
      </Helmet>

      <div className="mb-8">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
          <Mail className="w-3.5 h-3.5" /> Contact
        </span>
        <h1 className="mt-3 text-3xl font-bold text-slate-900 dark:text-white">Get in Touch</h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Spotted a bug, want to suggest a new mini tool, or have a general question? Send us a note.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-slate-200 dark:border-white/[0.08] bg-white dark:bg-[#111824] p-6 sm:p-8 space-y-5 shadow-xl"
      >
        {/* Honeypot field hidden from real users */}
        <input
          type="text"
          name="website"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
          className="hidden"
          aria-hidden="true"
        />

        <div>
          <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Your Name
          </label>
          <input
            id="contact-name"
            type="text"
            required
            minLength={2}
            maxLength={80}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex Morgan"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Email Address
          </label>
          <input
            id="contact-email"
            type="email"
            required
            maxLength={120}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="contact-msg" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Message
          </label>
          <textarea
            id="contact-msg"
            rows={5}
            required
            minLength={10}
            maxLength={3000}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="How can we help?"
            className={inputClass}
          />
        </div>

        {error && (
          <div className="p-3.5 rounded-xl border border-red-500/30 bg-red-500/10 text-xs text-red-400">
            {error}
          </div>
        )}

        {success && (
          <div className="flex items-center gap-2 p-3.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-xs text-emerald-400">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{success}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={sending}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#34D399] hover:bg-[#10B981] text-[#052E16] text-sm font-semibold transition-all disabled:opacity-50"
        >
          {sending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          <span>{sending ? 'Sending...' : 'Send Message'}</span>
        </button>
      </form>
    </div>
  );
};
