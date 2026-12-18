import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Check,
  ChevronDown,
  Globe,
  Menu,
  Moon,
  Share2,
  Star,
  Sun,
  X,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { ToolIcon } from './ToolIcon';
import { FALLBACK_TOOLS, TOOL_THEMES } from '../lib/toolsMeta';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ isDark, onToggleTheme }) => {
  const [catOpen, setCatOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [starred, setStarred] = useState(false);
  const catRef = useRef<HTMLDivElement>(null);
  const langRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    setCatOpen(false);
    setLangOpen(false);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (catRef.current && !catRef.current.contains(e.target as Node)) setCatOpen(false);
      if (langRef.current && !langRef.current.contains(e.target as Node)) setLangOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: 'ToolboxBits — Free Online Mini Tools', url });
        return;
      } catch {
        // fallback to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-[13px] font-medium transition-colors duration-150 ${
      isActive
        ? 'text-slate-900 dark:text-white'
        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 dark:border-white/[0.06] bg-white/80 dark:bg-[#060A0F]/80 backdrop-blur-xl">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Left: Brand + Version Badge */}
        <div className="flex items-center gap-2.5 shrink-0">
          <Link to="/" className="flex items-center focus:outline-none group" aria-label="ToolboxBits Home">
            <BrandLogo className="transition-opacity group-hover:opacity-90" />
          </Link>
          <span className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/25 whitespace-nowrap">
            v1.0 • Free
          </span>
        </div>

        {/* Center: Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Main navigation">
          <NavLink to="/" end className={navLinkClass}>
            All Tools
          </NavLink>

          <div className="relative" ref={catRef}>
            <button
              type="button"
              onClick={() => setCatOpen((o) => !o)}
              className="inline-flex items-center gap-1 text-[13px] font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
              aria-expanded={catOpen}
            >
              Categories
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-150 ${catOpen ? 'rotate-180' : ''}`} />
            </button>

            {catOpen && (
              <div className="absolute left-0 mt-3 w-72 rounded-xl border border-slate-200 dark:border-white/[0.08] bg-white dark:bg-[#111824] shadow-2xl p-2 animate-fade-in">
                <div className="px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  All Utilities
                </div>
                {FALLBACK_TOOLS.map((tool) => {
                  const theme = TOOL_THEMES[tool.slug];
                  return (
                    <Link
                      key={tool.slug}
                      to={`/tools/${tool.slug}`}
                      className="flex items-center gap-3 px-2.5 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-white/[0.05] transition-colors group"
                    >
                      <span className={`p-1.5 rounded-lg border ${theme?.iconBg || ''} ${theme?.iconColor || ''}`}>
                        <ToolIcon slug={tool.slug} className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-slate-900 dark:text-white group-hover:text-emerald-400 transition-colors">
                          {tool.title}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                          {tool.shortDescription}
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          <NavLink to="/tools/image-compressor" className={navLinkClass}>
            Image Tools
          </NavLink>
          <NavLink to="/tools/pdf-compressor" className={navLinkClass}>
            PDF Tools
          </NavLink>
          <NavLink to="/tools/qr-code-generator" className={navLinkClass}>
            Developer Tools
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            About
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            Contact
          </NavLink>
        </nav>

        {/* Right: Controls */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Theme Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="relative inline-flex items-center w-12 h-7 rounded-full border border-slate-300 dark:border-white/10 bg-slate-100 dark:bg-[#111824] p-0.5 transition-colors hover:border-slate-400 dark:hover:border-white/20"
          >
            <span
              className={`inline-flex items-center justify-center w-5 h-5 rounded-full bg-white dark:bg-slate-200 text-slate-800 shadow-sm transform transition-transform duration-200 ${
                isDark ? 'translate-x-0' : 'translate-x-5'
              }`}
            >
              {isDark ? <Moon className="w-3 h-3 text-slate-800" /> : <Sun className="w-3 h-3 text-amber-500" />}
            </span>
          </button>

          {/* Language Selector */}
          <div className="relative hidden sm:block" ref={langRef}>
            <button
              type="button"
              onClick={() => setLangOpen((o) => !o)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111824] text-xs font-medium text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-white/20 transition-colors"
            >
              <span>EN</span>
              <ChevronDown className="w-3 h-3 opacity-70" />
            </button>
            {langOpen && (
              <div className="absolute right-0 mt-2 w-36 rounded-xl border border-slate-200 dark:border-white/[0.08] bg-white dark:bg-[#111824] shadow-xl p-1.5 animate-fade-in">
                <button
                  type="button"
                  onClick={() => setLangOpen(false)}
                  className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-medium bg-emerald-500/10 text-emerald-500"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5" /> English
                  </span>
                  <Check className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          {/* Star on GitHub */}
          <button
            type="button"
            onClick={() => setStarred((s) => !s)}
            className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111824] text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-slate-300 dark:hover:border-white/20 transition-all active:scale-[0.98]"
          >
            <Star className={`w-3.5 h-3.5 ${starred ? 'fill-amber-400 text-amber-400' : 'text-slate-400'}`} />
            <span>{starred ? 'Starred' : 'Star on GitHub'}</span>
          </button>

          {/* Share Button */}
          <button
            type="button"
            onClick={handleShare}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111824] text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-slate-300 dark:hover:border-white/20 transition-all active:scale-[0.98]"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Share2 className="w-3.5 h-3.5 text-slate-400" />}
            <span>{copied ? 'Copied' : 'Share'}</span>
          </button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111824] text-slate-700 dark:text-slate-200"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 dark:border-white/[0.06] bg-white dark:bg-[#0B111A] px-4 py-4 space-y-3 animate-fade-in">
          <div className="grid grid-cols-1 gap-1">
            <Link
              to="/"
              className="px-3 py-2 rounded-lg text-sm font-medium text-slate-800 dark:text-white hover:bg-slate-100 dark:hover:bg-white/[0.05]"
            >
              All Tools
            </Link>
            {FALLBACK_TOOLS.map((tool) => {
              const theme = TOOL_THEMES[tool.slug];
              return (
                <Link
                  key={tool.slug}
                  to={`/tools/${tool.slug}`}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/[0.05]"
                >
                  <span className={theme?.iconColor}>
                    <ToolIcon slug={tool.slug} className="w-4 h-4" />
                  </span>
                  <span>{tool.title}</span>
                </Link>
              );
            })}
          </div>
          <div className="pt-2 border-t border-slate-200 dark:border-white/[0.06] flex items-center gap-4 px-3">
            <Link to="/about" className="text-sm text-slate-600 dark:text-slate-400 hover:text-white">
              About
            </Link>
            <Link to="/contact" className="text-sm text-slate-600 dark:text-slate-400 hover:text-white">
              Contact
            </Link>
            <Link to="/privacy" className="text-sm text-slate-600 dark:text-slate-400 hover:text-white">
              Privacy
            </Link>
            <button
              type="button"
              onClick={handleShare}
              className="ml-auto inline-flex items-center gap-1.5 text-xs font-medium text-emerald-500"
            >
              <Share2 className="w-3.5 h-3.5" />
              {copied ? 'Copied!' : 'Share'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
