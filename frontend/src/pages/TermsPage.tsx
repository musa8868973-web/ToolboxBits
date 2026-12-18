import React from 'react';
import { Helmet } from 'react-helmet-async';
import { FileCheck } from 'lucide-react';

export const TermsPage: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 animate-fade-in">
      <Helmet>
        <title>Terms of Service — ToolboxBits</title>
        <meta name="description" content="Terms of service for using ToolboxBits free online mini tools." />
      </Helmet>

      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
        <FileCheck className="w-3.5 h-3.5" /> Terms of Service
      </span>
      <h1 className="mt-3 text-3xl font-bold text-slate-900 dark:text-white">Terms of Service</h1>
      <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">Last updated: December 2026</p>

      <div className="mt-8 space-y-6 rounded-2xl border border-slate-200 dark:border-white/[0.08] bg-white dark:bg-[#111824] p-6 sm:p-8 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        <section>
          <h2 className="text-base font-semibold text-slate-900 dark:text-white mb-2">
            1. Free Use
          </h2>
          <p>
            ToolboxBits provides free online utilities for personal and commercial use. You may use the
            generated outputs (such as compressed files and QR codes) without restriction.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-slate-900 dark:text-white mb-2">
            2. Disclaimer of Warranties
          </h2>
          <p>
            All tools are provided &ldquo;as is&rdquo; without warranty of any kind. Exchange rates in the
            Currency Converter are mid-market reference rates and should be verified with your financial
            institution before making transactions.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-slate-900 dark:text-white mb-2">
            3. Acceptable Use
          </h2>
          <p>
            You agree not to abuse, scrape, or attempt to disrupt the API endpoints or rate limits.
          </p>
        </section>
      </div>
    </div>
  );
};
