import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { FALLBACK_TOOLS } from '../lib/toolsMeta';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-200/80 dark:border-white/[0.06] bg-white/60 dark:bg-[#060A0F]/90 mt-16">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-3">
            <Link to="/" className="inline-flex items-center">
              <BrandLogo />
            </Link>
            <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400 max-w-xs">
              Fast, private, 100% browser-based mini utilities. No signups, no tracking, no file uploads.
            </p>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Private by Design</span>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-200 mb-3">
              File &amp; Generator Tools
            </h3>
            <ul className="space-y-2">
              {FALLBACK_TOOLS.slice(0, 3).map((t) => (
                <li key={t.slug}>
                  <Link
                    to={`/tools/${t.slug}`}
                    className="text-xs text-slate-500 dark:text-slate-400 hover:text-emerald-500 dark:hover:text-emerald-400 transition-colors"
                  >
                    {t.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-200 mb-3">
              Text &amp; Calculators
            </h3>
            <ul className="space-y-2">
              {FALLBACK_TOOLS.slice(3).map((t) => (
                <li key={t.slug}>
                  <Link
                    to={`/tools/${t.slug}`}
                    className="text-xs text-slate-500 dark:text-slate-400 hover:text-emerald-500 dark:hover:text-emerald-400 transition-colors"
                  >
                    {t.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-200 mb-3">
              Company &amp; Legal
            </h3>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-xs text-slate-500 dark:text-slate-400 hover:text-emerald-500 dark:hover:text-emerald-400 transition-colors">
                  About ToolboxBits
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-xs text-slate-500 dark:text-slate-400 hover:text-emerald-500 dark:hover:text-emerald-400 transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-xs text-slate-500 dark:text-slate-400 hover:text-emerald-500 dark:hover:text-emerald-400 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-xs text-slate-500 dark:text-slate-400 hover:text-emerald-500 dark:hover:text-emerald-400 transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-200 dark:border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-500">
          <p>© {new Date().getFullYear()} ToolboxBits. All rights reserved.</p>
          <p>Built for speed, privacy, and everyday productivity.</p>
        </div>
      </div>
    </footer>
  );
};
