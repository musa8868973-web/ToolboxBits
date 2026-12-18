import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Shield } from 'lucide-react';

export const PrivacyPage: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 animate-fade-in">
      <Helmet>
        <title>Privacy Policy — ToolboxBits</title>
        <meta name="description" content="ToolboxBits privacy policy: local browser processing, zero file uploads, and minimal data handling." />
      </Helmet>

      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
        <Shield className="w-3.5 h-3.5" /> Privacy Policy
      </span>
      <h1 className="mt-3 text-3xl font-bold text-slate-900 dark:text-white">Privacy Policy</h1>
      <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">Last updated: December 2026</p>

      <div className="mt-8 space-y-6 rounded-2xl border border-slate-200 dark:border-white/[0.08] bg-white dark:bg-[#111824] p-6 sm:p-8 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        <section>
          <h2 className="text-base font-semibold text-slate-900 dark:text-white mb-2">
            1. Local File Processing
          </h2>
          <p>
            Our Image Compressor, PDF Compressor, QR Code Generator, Word Counter, and Age Calculator
            run 100% locally inside your web browser. Your images, PDFs, and text are never uploaded
            to or stored on our servers.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-slate-900 dark:text-white mb-2">
            2. Currency &amp; Contact Requests
          </h2>
          <p>
            When you use the Currency Converter, only the currency codes and amount are sent to our API
            to fetch the latest mid-market exchange rate. When you submit the Contact form, your name,
            email, and message are used solely to respond to your inquiry.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-slate-900 dark:text-white mb-2">
            3. Cookies &amp; Local Storage
          </h2>
          <p>
            We use browser local storage to remember your dark/light theme preference and cookie notice
            dismissal. Third-party advertising partners (such as Google AdSense, when enabled) may use
            cookies to serve relevant ads.
          </p>
        </section>
      </div>
    </div>
  );
};
