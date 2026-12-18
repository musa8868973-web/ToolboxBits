import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowRight, Lock, ShieldCheck, Sparkles, Zap } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 animate-fade-in">
      <Helmet>
        <title>About ToolboxBits — Free, Private Online Mini Tools</title>
        <meta
          name="description"
          content="Learn about ToolboxBits, our privacy-first philosophy, and how our browser-based utilities work without signups or file uploads."
        />
      </Helmet>

      <div className="space-y-4">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
          <Sparkles className="w-3.5 h-3.5" /> About Us
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
          Everyday Utilities Built for Speed &amp; Privacy
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
          ToolboxBits was created with a simple goal: give people fast, clean, reliable online tools
          without forcing them to create an account, install bloated software, or upload private files
          to unknown servers.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
        {[
          {
            icon: <Lock className="w-5 h-5 text-emerald-400" />,
            title: '100% Client-Side',
            desc: 'Image compression, PDF shrinking, QR generation, word counting, and age math all run directly in your browser.',
          },
          {
            icon: <Zap className="w-5 h-5 text-amber-400" />,
            title: 'Instant & Free',
            desc: 'No paywalls, no watermarks, and no daily limits. Open a tool and get your result in seconds.',
          },
          {
            icon: <ShieldCheck className="w-5 h-5 text-sky-400" />,
            title: 'No Signups',
            desc: 'We never ask for your email address or personal details just to use a basic utility.',
          },
        ].map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-slate-200 dark:border-white/[0.08] bg-white dark:bg-[#111824] p-6"
          >
            <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-white/[0.05] flex items-center justify-center mb-4">
              {item.icon}
            </div>
            <h2 className="text-base font-semibold text-slate-900 dark:text-white">{item.title}</h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {item.desc}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-10 rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.05] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-base font-semibold text-slate-900 dark:text-white">
            Have a tool suggestion or feedback?
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            We are always adding new utilities based on what you need.
          </p>
        </div>
        <Link
          to="/contact"
          className="shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#34D399] hover:bg-[#10B981] text-[#052E16] text-xs font-semibold transition-colors"
        >
          <span>Contact Us</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
};
