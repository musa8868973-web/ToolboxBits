import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Cookie, X } from 'lucide-react';

const STORAGE_KEY = 'tb_cookie_consent_v1';

export const CookieBanner: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(STORAGE_KEY)) {
        const timer = setTimeout(() => setVisible(true), 1200);
        return () => clearTimeout(timer);
      }
    } catch {
      // ignore
    }
  }, []);

  const accept = () => {
    try {
      localStorage.setItem(STORAGE_KEY, 'accepted');
    } catch {
      // ignore
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 right-4 left-4 sm:left-auto sm:max-w-sm z-40 rounded-2xl border border-slate-200 dark:border-white/10 bg-white/95 dark:bg-[#111824]/95 backdrop-blur-xl p-4 shadow-2xl animate-fade-in-up">
      <div className="flex items-start gap-3">
        <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 shrink-0">
          <Cookie className="w-4 h-4" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold text-slate-900 dark:text-white">
            Privacy &amp; Cookies
          </p>
          <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400 mt-1">
            We use minimal local storage for your theme preference and essential analytics. Files never leave your browser.{' '}
            <Link to="/privacy" className="text-emerald-500 hover:underline">
              Learn more
            </Link>
          </p>
          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              onClick={accept}
              className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-[#052E16] text-xs font-semibold transition-colors"
            >
              Got it
            </button>
          </div>
        </div>
        <button
          type="button"
          onClick={accept}
          aria-label="Dismiss"
          className="text-slate-400 hover:text-slate-600 dark:hover:text-white p-1"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
