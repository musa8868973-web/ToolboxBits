import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useQuery } from '@tanstack/react-query';
import {
  ArrowRight,
  Calculator,
  FileText,
  Image as ImageIcon,
  Lock,
  RefreshCw,
  Search,
  Sparkles,
  Type,
  X,
} from 'lucide-react';
import { api } from '../lib/api';
import { FALLBACK_TOOLS, FILTER_PILLS, TOOL_THEMES } from '../lib/toolsMeta';
import { ToolCard } from '../components/ToolCard';
import { AdSlot } from '../components/AdSlot';

const FILTER_ICONS: Record<string, React.ReactNode> = {
  all: <Sparkles className="w-3.5 h-3.5 text-emerald-400" />,
  images: <ImageIcon className="w-3.5 h-3.5 text-emerald-400" />,
  pdf: <FileText className="w-3.5 h-3.5 text-orange-400" />,
  converters: <RefreshCw className="w-3.5 h-3.5 text-emerald-400" />,
  calculators: <Calculator className="w-3.5 h-3.5 text-amber-400" />,
  'text-tools': <Type className="w-3.5 h-3.5 text-sky-400" />,
};

export const HomePage: React.FC = () => {
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const searchRef = useRef<HTMLInputElement>(null);

  const { data: toolsData } = useQuery({
    queryKey: ['tools'],
    queryFn: () => api.getTools(),
    initialData: { tools: FALLBACK_TOOLS },
    staleTime: 5 * 60_000,
    retry: 1,
  });

  const { data: homeSeo } = useQuery({
    queryKey: ['home-seo'],
    queryFn: () => api.getHomeSeo(),
    staleTime: 10 * 60_000,
    retry: 1,
  });

  // Cmd+K / Ctrl+K shortcut to focus search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredTools = useMemo(() => {
    const list = toolsData?.tools?.length ? toolsData.tools : FALLBACK_TOOLS;
    const q = search.trim().toLowerCase();

    return list.filter((tool) => {
      const theme = TOOL_THEMES[tool.slug];
      const matchesCategory =
        activeFilter === 'all' ||
        theme?.filterKey === activeFilter ||
        tool.category === activeFilter;

      if (!matchesCategory) return false;
      if (!q) return true;

      const haystack = [
        tool.title,
        tool.shortDescription,
        theme?.cardDescription || '',
        theme?.tags || '',
        ...(tool.keywords || []),
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [toolsData, search, activeFilter]);

  return (
    <div className="max-w-[1160px] mx-auto px-4 sm:px-6 pt-12 sm:pt-16 pb-10">
      {homeSeo && (
        <Helmet>
          <title>{homeSeo.title}</title>
          <meta name="description" content={homeSeo.description} />
          <link rel="canonical" href={homeSeo.canonical} />
          {homeSeo.jsonLd?.map((schema, i) => (
            <script key={i} type="application/ld+json">
              {JSON.stringify(schema)}
            </script>
          ))}
        </Helmet>
      )}

      {/* Hero Section */}
      <section className="text-center max-w-3xl mx-auto animate-fade-in-up">
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15]">
          Free Online Mini Tools,{' '}
          <span className="bg-gradient-to-r from-[#34D399] to-[#10B981] bg-clip-text text-transparent">
            No Signups.
          </span>
        </h1>

        <p className="mt-4 text-sm sm:text-[16px] leading-relaxed text-slate-600 dark:text-slate-400 max-w-[600px] mx-auto">
          Fast, private, 100% browser-based utilities. Compress files, generate QR codes,
          convert currencies, and count words instantly.
        </p>

        {/* Search Bar */}
        <div className="mt-8 max-w-[560px] mx-auto">
          <div className="relative flex items-center rounded-xl border border-emerald-500/40 bg-white dark:bg-[#0D141F] shadow-[0_0_28px_rgba(16,185,129,0.12)] focus-within:border-emerald-400 focus-within:shadow-[0_0_32px_rgba(16,185,129,0.2)] transition-all">
            <Search className="w-4 h-4 text-slate-400 ml-4 shrink-0" />
            <input
              ref={searchRef}
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search mini tools... (e.g. PDF, Image, QR)"
              aria-label="Search mini tools"
              className="w-full bg-transparent px-3 py-3.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none"
            />
            {search ? (
              <button
                type="button"
                onClick={() => setSearch('')}
                aria-label="Clear search"
                className="mr-2 p-1 rounded-md text-slate-400 hover:text-slate-600 dark:hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            ) : (
              <kbd className="hidden sm:inline-flex items-center gap-0.5 mr-3 px-2 py-1 rounded-md border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-white/[0.04] text-[11px] font-medium text-slate-500 dark:text-slate-400 shrink-0">
                ⌘ K
              </kbd>
            )}
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
          {FILTER_PILLS.map((pill) => {
            const active = activeFilter === pill.id;
            return (
              <button
                key={pill.id}
                type="button"
                onClick={() => setActiveFilter(pill.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all duration-150 active:scale-[0.97] ${
                  active
                    ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-700 dark:text-white shadow-[0_0_15px_rgba(16,185,129,0.15)]'
                    : 'bg-white dark:bg-[#0F1722] border-slate-200 dark:border-white/[0.08] text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-white/20'
                }`}
              >
                {FILTER_ICONS[pill.id]}
                <span>{pill.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Tool Cards Grid */}
      <section className="mt-10" aria-label="Mini tools">
        {filteredTools.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 dark:border-white/[0.08] bg-white dark:bg-[#0F1722] p-10 text-center">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              No tools matched <span className="font-semibold text-slate-900 dark:text-white">"{search}"</span>.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setActiveFilter('all');
              }}
              className="mt-3 inline-flex items-center px-4 py-2 rounded-lg bg-emerald-500/15 text-emerald-400 text-xs font-semibold hover:bg-emerald-500/25 transition-colors"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredTools.map((tool, index) => (
              <ToolCard key={tool.slug} tool={tool} index={index} />
            ))}
          </div>
        )}
      </section>

      {/* Bottom Privacy + Ad Banner Row */}
      <section className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-8 rounded-xl border border-emerald-500/25 bg-emerald-500/[0.06] dark:bg-emerald-950/20 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5">
            <span className="shrink-0 p-2 rounded-lg bg-emerald-500/10 text-emerald-500 dark:text-emerald-400 border border-emerald-500/20">
              <Lock className="w-4 h-4" />
            </span>
            <p className="text-xs sm:text-[13px] leading-relaxed text-slate-700 dark:text-slate-300">
              <strong className="font-semibold text-slate-900 dark:text-white">Private by Design:</strong>{' '}
              Files are processed 100% locally in your browser. No files are ever uploaded to a server.
            </p>
          </div>
          <Link
            to="/privacy"
            className="shrink-0 inline-flex items-center gap-1 text-xs font-medium text-sky-500 dark:text-sky-400 hover:underline whitespace-nowrap"
          >
            <span>Learn more about privacy</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <AdSlot className="lg:col-span-4" />
      </section>
    </div>
  );
};
